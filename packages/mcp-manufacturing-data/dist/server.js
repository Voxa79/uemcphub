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
// Manufacturing Data APIs MCP Server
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
    name: "Manufacturing Data APIs Server",
    version: "1.0.0"
});
// Register the search_manufacturing_datasets tool
server.registerTool({
    name: "search_manufacturing_datasets",
    description: "Searches for manufacturing datasets in the European Data Portal",
    inputSchema: {
        type: "object",
        properties: {
            query: { type: "string", description: "Search query for manufacturing datasets" },
            theme: { type: "string", description: "Theme/category of datasets" },
            format: { type: "string", description: "Format of the datasets" }
        },
        required: ["query"]
    },
    handler: async (input) => {
        try {
            // In a real implementation, we would search the European Data Portal
            // For this example, we'll just return mock dataset results
            const datasets = [
                {
                    id: "dataset-001",
                    title: "Industrial Production Statistics 2023",
                    description: "Comprehensive statistics on industrial production across EU member states",
                    theme: "industry",
                    format: "JSON",
                    euSource: "European Data Portal",
                    compliance: "EU sovereign industrial data"
                },
                {
                    id: "dataset-002",
                    title: "Manufacturing Innovation Indicators",
                    description: "Key performance indicators for manufacturing innovation in the EU",
                    theme: "industry",
                    format: "CSV",
                    euSource: "European Data Portal",
                    compliance: "EU sovereign industrial data"
                }
            ];
            return {
                datasets,
                count: datasets.length,
                message: "Successfully searched manufacturing datasets",
                euSource: "European Data Portal (EU)",
                compliance: "EU sovereign manufacturing data"
            };
        }
        catch (error) {
            return {
                datasets: null,
                count: 0,
                message: `Error searching manufacturing datasets: ${error instanceof Error ? error.message : 'Unknown error'}`,
                euSource: null,
                compliance: null
            };
        }
    }
});
// Register the get_industrial_standards tool
server.registerTool({
    name: "get_industrial_standards",
    description: "Retrieves industrial standards from the European Standards Catalogue",
    inputSchema: {
        type: "object",
        properties: {
            category: { type: "string", description: "Category of industrial standards" },
            standardNumber: { type: "string", description: "Specific standard number to retrieve" }
        },
        required: []
    },
    handler: async (input) => {
        try {
            // In a real implementation, we would retrieve standards from the catalogue
            // For this example, we'll just return mock standards
            const standards = [
                {
                    id: "CEN-EN-12345",
                    title: "Industrial Safety Standards for Manufacturing Equipment",
                    description: "European standard for safety requirements in manufacturing equipment",
                    category: "safety",
                    status: "active",
                    euSource: "CEN Standards Catalogue",
                    compliance: "EU industrial standards"
                },
                {
                    id: "CENELEC-IEC-67890",
                    title: "Electrical Safety Standards for Industrial Machinery",
                    description: "European electrical safety standard for industrial machinery",
                    category: "electrical",
                    status: "active",
                    euSource: "CENELEC Standards Catalogue",
                    compliance: "EU industrial standards"
                }
            ];
            return {
                standards,
                count: standards.length,
                message: "Successfully retrieved industrial standards",
                euSource: "European Standards Catalogue (EU)",
                compliance: "EU industrial standards"
            };
        }
        catch (error) {
            return {
                standards: null,
                count: 0,
                message: `Error retrieving industrial standards: ${error instanceof Error ? error.message : 'Unknown error'}`,
                euSource: null,
                compliance: null
            };
        }
    }
});
// Register the get_manufacturing_statistics tool
server.registerTool({
    name: "get_manufacturing_statistics",
    description: "Retrieves manufacturing statistics from Eurostat",
    inputSchema: {
        type: "object",
        properties: {
            indicator: {
                type: "string",
                enum: ["sts_inpr_m", "sts_inpr_q", "sts_inpr_a", "sts_inpr_p"],
                description: "Eurostat indicator code for manufacturing statistics"
            },
            country: { type: "string", description: "Country code (e.g., FR, DE, IT)" },
            period: { type: "string", description: "Time period (e.g., 2023, 2023Q1, 2023M01)" }
        },
        required: ["indicator"]
    },
    handler: async (input) => {
        try {
            // In a real implementation, we would retrieve statistics from Eurostat
            // For this example, we'll just return mock statistics
            const statistics = {
                indicator: input.indicator,
                country: input.country || "EU",
                period: input.period || "2023",
                value: Math.random() * 100 + 50, // Mock value
                unit: "Index",
                euSource: "Eurostat",
                compliance: "EU official statistics"
            };
            return {
                statistics,
                message: "Successfully retrieved manufacturing statistics",
                euSource: "Eurostat (EU)",
                compliance: "EU official manufacturing statistics"
            };
        }
        catch (error) {
            return {
                statistics: null,
                message: `Error retrieving manufacturing statistics: ${error instanceof Error ? error.message : 'Unknown error'}`,
                euSource: null,
                compliance: null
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
        <head><title>Manufacturing Data APIs Server</title></head>
        <body>
          <h1>Manufacturing Data APIs Server</h1>
          <p>Available tools:</p>
          <ul>
            <li><strong>search_manufacturing_datasets</strong> - Search for manufacturing datasets</li>
            <li><strong>get_industrial_standards</strong> - Get industrial standards</li>
            <li><strong>get_manufacturing_statistics</strong> - Get manufacturing statistics</li>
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
    console.log('Manufacturing Data APIs MCP Server is running');
    // Start HTTP server on port 3001
    const PORT = 3001;
    httpServer.listen(PORT, () => {
        console.log(`Manufacturing Data APIs HTTP Server is running on port ${PORT}`);
        console.log(`Access the server at: http://localhost:${PORT}`);
    });
}).catch((error) => {
    console.error('Failed to start Manufacturing Data APIs MCP Server:', error);
});
//# sourceMappingURL=server.js.map