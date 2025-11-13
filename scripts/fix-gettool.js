#!/usr/bin/env node

// Script to fix the getTool method in all MCP servers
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

console.log('Fixing getTool method in all MCP servers...');

serverPackages.forEach((packageName) => {
  const packagePath = path.join(__dirname, '..', 'packages', packageName);
  const serverPath = path.join(packagePath, 'src', 'server.ts');
  
  if (fs.existsSync(serverPath)) {
    console.log('Processing ' + packageName + '...');
    
    // Read the current server file
    let content = fs.readFileSync(serverPath, 'utf8');
    
    // Fix the getTool method by removing the extra line
    const fixedGetTool = `getTool(name: string): MCPTool | undefined {
    return this.tools.find(tool => tool.name === name);
  }`;
    
    // Replace the incorrect getTool method
    const regex = /getTool\(name: string\): MCPTool \| undefined \{[^}]+\}/g;
    content = content.replace(regex, fixedGetTool);
    
    // Write the updated content
    fs.writeFileSync(serverPath, content);
    console.log('  Fixed ' + packageName);
  } else {
    console.log('  ' + packageName + ' not found');
  }
});

console.log('All servers fixed!');