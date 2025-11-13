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
exports.server = void 0;
// Genomic Data APIs MCP Server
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
    name: "UE Genomic Data APIs Server",
    version: "1.0.0"
});
exports.server = server;
// Register the search_genomic_datasets tool
server.registerTool({
    name: "search_genomic_datasets",
    description: "Search for genomic datasets in European repositories",
    inputSchema: {
        type: "object",
        properties: {
            query: { type: "string", description: "Search query for genomic datasets" },
            filters: {
                type: "object",
                description: "Additional filters for the search",
                properties: {
                    dataType: { type: "string", description: "Type of genomic data" },
                    accessType: { type: "string", description: "Access type (open, controlled, etc.)" }
                }
            }
        },
        required: ["query"]
    },
    handler: async (input) => {
        try {
            // In a real implementation, we would query the European Genome-Phenome Archive
            // and other genomic data repositories
            // For this example, we'll just return mock data
            // Mock response simulating search results
            const mockResults = [
                {
                    id: "EGA-DS-12345",
                    title: "European Genome-Phenome Archive Dataset",
                    description: "Genomic data from European populations",
                    dataType: "Whole genome sequencing",
                    accessType: "Controlled",
                    size: "1.2 TB",
                    lastUpdated: "2025-10-15"
                },
                {
                    id: "B1MG-2025-001",
                    title: "B1MG Project Catalog Data",
                    description: "Genomic data from the Beyond 1 Million Genomes project",
                    dataType: "Exome sequencing",
                    accessType: "Open",
                    size: "450 GB",
                    lastUpdated: "2025-11-01"
                }
            ];
            return {
                success: true,
                results: mockResults,
                totalResults: mockResults.length,
                message: `Found ${mockResults.length} genomic datasets matching your query`
            };
        }
        catch (error) {
            return {
                success: false,
                results: [],
                totalResults: 0,
                message: `Error searching genomic datasets: ${error instanceof Error ? error.message : 'Unknown error'}`
            };
        }
    }
});
// Register the get_genomic_metadata tool
server.registerTool({
    name: "get_genomic_metadata",
    description: "Get metadata for a specific genomic dataset",
    inputSchema: {
        type: "object",
        properties: {
            datasetId: { type: "string", description: "ID of the genomic dataset" }
        },
        required: ["datasetId"]
    },
    handler: async (input) => {
        try {
            // In a real implementation, we would fetch metadata from genomic data repositories
            // For this example, we'll just return mock data
            // Mock response simulating dataset metadata
            const mockMetadata = {
                id: input.datasetId,
                title: "European Genome-Phenome Archive Dataset",
                description: "Genomic data from European populations with phenotypic information",
                dataType: "Whole genome sequencing",
                accessType: "Controlled",
                size: "1.2 TB",
                lastUpdated: "2025-10-15",
                contributors: [
                    { name: "European Bioinformatics Institute", role: "Data curator" },
                    { name: "University Hospital System", role: "Data provider" }
                ],
                publications: [
                    { title: "Genomic analysis of European populations", doi: "10.1038/eu-gen.2025.123" }
                ],
                technicalSpecifications: {
                    sequencingTechnology: "Illumina NovaSeq 6000",
                    readLength: "150 bp",
                    coverage: "30x"
                },
                ethicalApprovals: [
                    { id: "EA-2025-001", name: "European Genome Data Ethics Board" }
                ]
            };
            return {
                success: true,
                metadata: mockMetadata,
                message: "Successfully retrieved metadata for genomic dataset"
            };
        }
        catch (error) {
            return {
                success: false,
                metadata: null,
                message: `Error retrieving metadata: ${error instanceof Error ? error.message : 'Unknown error'}`
            };
        }
    }
});
// Register the request_genomic_access tool
server.registerTool({
    name: "request_genomic_access",
    description: "Request access to controlled genomic datasets",
    inputSchema: {
        type: "object",
        properties: {
            datasetId: { type: "string", description: "ID of the genomic dataset" },
            purpose: { type: "string", description: "Purpose of data access request" },
            researcherInfo: {
                type: "object",
                description: "Researcher information",
                properties: {
                    name: { type: "string" },
                    institution: { type: "string" },
                    email: { type: "string" },
                    orcid: { type: "string" }
                },
                required: ["name", "institution", "email"]
            },
            projectInfo: {
                type: "object",
                description: "Research project information",
                properties: {
                    title: { type: "string" },
                    description: { type: "string" },
                    ethicsApproval: { type: "string" }
                },
                required: ["title", "description"]
            }
        },
        required: ["datasetId", "purpose", "researcherInfo", "projectInfo"]
    },
    handler: async (input) => {
        try {
            // In a real implementation, we would submit the access request to the appropriate
            // data access committee and handle the approval workflow
            // For this example, we'll just return mock data
            // Mock response simulating access request submission
            const requestId = `REQ-${Date.now()}`;
            return {
                success: true,
                requestId: requestId,
                status: "submitted",
                estimatedResponseTime: "2-3 weeks",
                message: `Access request ${requestId} submitted successfully for dataset ${input.datasetId}`
            };
        }
        catch (error) {
            return {
                success: false,
                requestId: null,
                status: "error",
                message: `Error submitting access request: ${error instanceof Error ? error.message : 'Unknown error'}`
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
        <head><title>Genomic Data APIs Server</title></head>
        <body>
          <h1>Genomic Data APIs Server</h1>
          <p>Available tools:</p>
          <ul>
            <li><strong>search_genomic_datasets</strong> - Search for genomic datasets</li>
            <li><strong>get_genomic_metadata</strong> - Get metadata for a genomic dataset</li>
            <li><strong>request_genomic_access</strong> - Request access to controlled genomic datasets</li>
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
    console.log('Genomic Data APIs MCP Server is running');
    // Start HTTP server on port 3002
    const PORT = 3002;
    httpServer.listen(PORT, () => {
        console.log(`Genomic Data APIs HTTP Server is running on port ${PORT}`);
        console.log(`Access the server at: http://localhost:${PORT}`);
    });
}).catch((error) => {
    console.error('Failed to start Genomic Data APIs MCP Server:', error);
});
//# sourceMappingURL=server.js.map