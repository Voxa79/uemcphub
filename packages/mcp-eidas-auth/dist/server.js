"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// eIDAS Authentication MCP Server
const eidas_validator_1 = require("./shared/utils/eidas-validator");
const eu_compliance_1 = require("./shared/config/eu-compliance");
const http = __importStar(require("http"));
const url = __importStar(require("url"));
// Initialize the eIDAS validator with EU compliance configuration
const eidasValidator = new eidas_validator_1.EidasValidator(eu_compliance_1.defaultEUComplianceConfig);
class MockServer {
    constructor(options) {
        this.tools = [];
        this.name = options.name;
        this.version = options.version;
    }
    registerTool(tool) {
        this.tools.push(tool);
    }
    getTool(name) {
        return this.tools.find(tool => tool.name === name);
    }
    async listen() {
        console.log(`${this.name} v${this.version} is running`);
        console.log(`Available tools: ${this.tools.map(t => t.name).join(', ')}`);
    }
}
// Create the MCP server
const server = new MockServer({
    name: "eIDAS Authentication Server",
    version: "1.0.0"
});
// Register the verify_eidas_certificate tool
server.registerTool({
    name: "verify_eidas_certificate",
    description: "Verifies an eIDAS certificate for authentication",
    inputSchema: {
        type: "object",
        properties: {
            certificate: { type: "string", description: "The eIDAS certificate to verify" }
        },
        required: ["certificate"]
    },
    handler: async (input) => {
        try {
            // In a real implementation, we would parse the certificate string into an EidasCertificate object
            // For this example, we'll assume it's already parsed
            const certificate = JSON.parse(input.certificate);
            // Verify the certificate
            const isValid = await eidasValidator.verifyCertificate(certificate);
            return {
                isValid,
                message: isValid
                    ? "Certificate is valid and meets EU eIDAS requirements"
                    : "Certificate is invalid or does not meet EU eIDAS requirements"
            };
        }
        catch (error) {
            return {
                isValid: false,
                message: `Error verifying certificate: ${error instanceof Error ? error.message : 'Unknown error'}`
            };
        }
    }
});
// Register the authenticate_user tool
server.registerTool({
    name: "authenticate_user",
    description: "Authenticates a user with eIDAS",
    inputSchema: {
        type: "object",
        properties: {
            certificate: { type: "string", description: "The user's eIDAS certificate" }
        },
        required: ["certificate"]
    },
    handler: async (input) => {
        try {
            // Parse the certificate
            const certificate = JSON.parse(input.certificate);
            // Verify the certificate first
            const isValid = await eidasValidator.verifyCertificate(certificate);
            if (!isValid) {
                return {
                    authenticated: false,
                    message: "Authentication failed: Certificate is invalid or does not meet EU eIDAS requirements"
                };
            }
            // In a real implementation, we would check if the user exists in our database
            // and create/update the user record as needed
            // For this example, we'll just return a success response
            return {
                authenticated: true,
                userId: certificate.userId,
                message: "User successfully authenticated with eIDAS",
                assuranceLevel: certificate.assuranceLevel
            };
        }
        catch (error) {
            return {
                authenticated: false,
                message: `Authentication failed: ${error instanceof Error ? error.message : 'Unknown error'}`
            };
        }
    }
});
// Create HTTP server to expose tools via REST API
const httpServer = http.createServer(async (req, res) => {
    const parsedUrl = url.parse(req.url || '', true);
    const path = parsedUrl.pathname;
    const method = req.method;
    // Set CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    // Handle OPTIONS request for CORS
    if (method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    // Handle GET request to list available tools
    if (method === 'GET' && path === '/tools') {
        const tools = server['tools'].map(tool => ({
            name: tool.name,
            description: tool.description
        }));
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ tools }, null, 2));
        return;
    }
    // Handle POST request to call a specific tool
    if (method === 'POST' && path?.startsWith('/tools/')) {
        const toolName = path.substring(7); // Remove '/tools/' prefix
        const tool = server.getTool(toolName);
        if (!tool) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: `Tool '${toolName}' not found` }));
            return;
        }
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', async () => {
            try {
                const input = body ? JSON.parse(body) : {};
                const result = await tool.handler(input);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(result, null, 2));
            }
            catch (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }));
            }
        });
        return;
    }
    // Handle root path
    if (method === 'GET' && path === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
      <html>
        <head><title>eIDAS Authentication Server</title></head>
        <body>
          <h1>eIDAS Authentication Server</h1>
          <p>Available tools:</p>
          <ul>
            <li><strong>verify_eidas_certificate</strong> - Verifies an eIDAS certificate</li>
            <li><strong>authenticate_user</strong> - Authenticates a user with eIDAS</li>
          </ul>
          <p>API endpoints:</p>
          <ul>
            <li>GET /tools - List all available tools</li>
            <li>POST /tools/{tool_name} - Call a specific tool</li>
          </ul>
        </body>
      </html>
    `);
        return;
    }
    // Handle 404
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
});
// Start both the MCP server and HTTP server
server.listen().then(() => {
    console.log('eIDAS Authentication MCP Server is running');
    // Start HTTP server on port 3009
    const PORT = 3009;
    httpServer.listen(PORT, () => {
        console.log(`eIDAS Authentication HTTP Server is running on port ${PORT}`);
        console.log(`Access the server at: http://localhost:${PORT}`);
    });
}).catch((error) => {
    console.error('Failed to start eIDAS Authentication MCP Server:', error);
});
//# sourceMappingURL=server.js.map