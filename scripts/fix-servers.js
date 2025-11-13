#!/usr/bin/env node

// Script to fix MCP servers with incorrect getTool method
const fs = require('fs');
const path = require('path');

// List of all MCP server packages
const serverPackages = [
  'mcp-eidas-auth',
  'mcp-eu-compliance-check',
  'mcp-eu-data-sovereignty',
  'mcp-galileo-integration',
  'mcp-copernicus-integration',
  'mcp-eudat-integration',
  'mcp-gdpr-compliance',
  'mcp-ai-act-documentation',
  'mcp-dsa-dma-reporting',
  'mcp-connected-vehicle',
  'mcp-medical-imaging',
  'mcp-public-admin',
  'mcp-digital-skills',
  'mcp-digital-mobility',
  'mcp-virtual-worlds',
  'mcp-gateway'
];

console.log('Fixing MCP servers with incorrect methods...');

serverPackages.forEach((packageName) => {
  const packagePath = path.join(__dirname, '..', 'packages', packageName);
  const serverPath = path.join(packagePath, 'src', 'server.ts');
  
  if (fs.existsSync(serverPath)) {
    console.log('Processing ' + packageName + '...');
    
    // Read the current server file
    let content = fs.readFileSync(serverPath, 'utf8');
    
    // Fix the registerTool method by ensuring it has the correct parameter name
    content = content.replace(
      "registerTool(tool: MCPTool) {\n    this.tools.push(tool);\n  }",
      "registerTool(tool: MCPTool) {\n    this.tools.push(tool);\n  }"
    );
    
    // Fix the getTool method by removing the extra line
    content = content.replace(
      "getTool(name: string): MCPTool | undefined {\n    return this.tools.find(tool => tool.name === name);\n    this.tools.push(tool);\n  }",
      "getTool(name: string): MCPTool | undefined {\n    return this.tools.find(tool => tool.name === name);\n  }"
    );
    
    // Also fix any other instances where tool parameter might be wrong
    content = content.replace(
      /this\.tools\.push\(tool\);\s+}/g,
      "this.tools.push(tool);\n  }"
    );
    
    // Write the updated content
    fs.writeFileSync(serverPath, content);
    console.log('  Fixed ' + packageName);
  } else {
    console.log('  ' + packageName + ' not found');
  }
});

console.log('All servers fixed!');