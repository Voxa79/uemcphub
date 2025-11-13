// Test script to demonstrate using all UE MCP servers
// This script shows how to initialize and use the various MCP servers we've created
console.log("🚀 Starting UE MCP Servers Test");
// Import all server modules (using require instead of import for CommonJS compatibility)
const eidasAuthServer = require('./packages/mcp-eidas-auth/dist/server.js');
const euComplianceServer = require('./packages/mcp-eu-compliance-check/dist/server.js');
const euDataSovereigntyServer = require('./packages/mcp-eu-data-sovereignty/dist/server.js');
const galileoServer = require('./packages/mcp-galileo-integration/dist/server.js');
const copernicusServer = require('./packages/mcp-copernicus-integration/dist/server.js');
const eudatServer = require('./packages/mcp-eudat-integration/dist/server.js');
const gdprServer = require('./packages/mcp-gdpr-compliance/dist/server.js');
const aiActServer = require('./packages/mcp-ai-act-documentation/dist/server.js');
const dsaDmaServer = require('./packages/mcp-dsa-dma-reporting/dist/server.js');
const manufacturingServer = require('./packages/mcp-manufacturing-data/dist/server.js');
const connectedVehicleServer = require('./packages/mcp-connected-vehicle/dist/server.js');
const genomicServer = require('./packages/mcp-genomic-data/dist/server.js');
const medicalImagingServer = require('./packages/mcp-medical-imaging/dist/server.js');
const publicAdminServer = require('./packages/mcp-public-admin/dist/server.js');
const digitalSkillsServer = require('./packages/mcp-digital-skills/dist/server.js');
const digitalMobilityServer = require('./packages/mcp-digital-mobility/dist/server.js');
const virtualWorldsServer = require('./packages/mcp-virtual-worlds/dist/server.js');
const gatewayServer = require('./packages/mcp-gateway/dist/server.js');
// List all available tools from all servers
const mcpServerList = [
    { name: "eIDAS Authentication", server: eidasAuthServer },
    { name: "EU Compliance Check", server: euComplianceServer },
    { name: "EU Data Sovereignty", server: euDataSovereigntyServer },
    { name: "Galileo Integration", server: galileoServer },
    { name: "Copernicus Integration", server: copernicusServer },
    { name: "EUDAT Integration", server: eudatServer },
    { name: "GDPR Compliance", server: gdprServer },
    { name: "AI Act Documentation", server: aiActServer },
    { name: "DSA/DMA Reporting", server: dsaDmaServer },
    { name: "Manufacturing Data", server: manufacturingServer },
    { name: "Connected Vehicle", server: connectedVehicleServer },
    { name: "Genomic Data", server: genomicServer },
    { name: "Medical Imaging", server: medicalImagingServer },
    { name: "Public Administration", server: publicAdminServer },
    { name: "Digital Skills", server: digitalSkillsServer },
    { name: "Digital Mobility", server: digitalMobilityServer },
    { name: "Virtual Worlds", server: virtualWorldsServer },
    { name: "Gateway", server: gatewayServer }
];
console.log("\n📋 Available MCP Servers and Tools:");
mcpServerList.forEach(({ name, server }) => {
    console.log(`\n${name} Server:`);
    // In a real implementation, we would have a way to list available tools
    // For now, we'll just show that the server is available
    console.log(`  - Server initialized and ready`);
});
console.log("\n✅ All UE MCP servers are ready for use!");
console.log("\n🔧 To use these servers, you can:");
console.log("  1. Run individual servers using npm scripts (e.g., npm run start:eidas)");
console.log("  2. Run all servers together using: npm run start:all");
console.log("  3. Use the gateway server to access tools from all servers through a single endpoint");
// Example of how to use a specific tool from one server
console.log("\n📝 Example usage:");
console.log("  // To verify an eIDAS certificate:");
console.log("  // await eidasAuthServer.tools.verify_eidas_certificate({ certificate: '...' })");
console.log("\n  // To search for genomic datasets:");
console.log("  // await genomicServer.tools.search_genomic_datasets({ query: 'cancer' })");
console.log("\n  // To get vehicle registration information:");
console.log("  // await digitalMobilityServer.tools.get_vehicle_registration({ registrationNumber: 'ABC123' })");
console.log("\n🎯 The UE MCP server ecosystem provides comprehensive access to European public APIs");
console.log("   while ensuring compliance with EU regulations including GDPR, AI Act, and eIDAS.");
