#!/usr/bin/env node

// Script to automatically add HTTP interface to MCP servers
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

console.log('Adding HTTP interfaces to MCP servers...');

serverPackages.forEach((packageName, index) => {
  const packagePath = path.join(__dirname, '..', 'packages', packageName);
  const serverPath = path.join(packagePath, 'src', 'server.ts');
  
  if (fs.existsSync(serverPath)) {
    console.log('Processing ' + packageName + '...');
    
    // Read the current server file
    let content = fs.readFileSync(serverPath, 'utf8');
    
    // Add HTTP imports if not already present
    if (!content.includes("import * as http from 'http';")) {
      content = content.replace(
        "// Mock MCP Server class for demonstration",
        "import * as http from 'http';\nimport * as url from 'url';\n\n// Mock MCP Server class for demonstration"
      );
    }
    
    // Add getTool method if not already present
    if (!content.includes("getTool(name: string)")) {
      // Find the registerTool method and add getTool after it
      content = content.replace(
        "registerTool(tool: MCPTool) {\n    this.tools.push(tool);\n  }",
        "registerTool(tool: MCPTool) {\n    this.tools.push(tool);\n  }\n\n  getTool(name: string): MCPTool | undefined {\n    return this.tools.find(tool => tool.name === name);\n  }"
      );
    }
    
    // Add HTTP server interface only if it doesn't already exist
    if (!content.includes("http.createServer")) {
      // Get the server name for the HTML page
      const serverNameMatch = content.match(/name: "([^"]+)"/);
      const serverName = serverNameMatch ? serverNameMatch[1] : packageName;
      
      // Add HTTP server interface
      const port = 3000 + index + 9; // Start from port 3009
      
      const httpCode = `
import * as http from 'http';
import * as url from 'url';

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
      res.end(JSON.stringify({ error: 'Tool \'' + toolName + '\' not found' }));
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
      } catch (error) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }));
      }
    });
    return;
  }

  // Handle root path
  if (method === 'GET' && path === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(\`
      <html>
        <head><title>${serverName}</title></head>
        <body>
          <h1>${serverName}</h1>
          <p>Server is running and ready to accept requests.</p>
          <p>API endpoints:</p>
          <ul>
            <li>GET /tools - List all available tools</li>
            <li>POST /tools/{tool_name} - Call a specific tool</li>
          </ul>
        </body>
      </html>
    \`);
    return;
  }

  // Handle 404
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

// Start both the MCP server and HTTP server
server.listen().then(() => {
  console.log('${serverName} is running');
  
  // Start HTTP server on port ${port}
  const PORT = ${port};
  httpServer.listen(PORT, () => {
    console.log('${serverName} HTTP Server is running on port ' + PORT);
    console.log('Access the server at: http://localhost:' + PORT);
  });
}).catch((error) => {
  console.error('Failed to start ${serverName}:', error);
});
`;

      // Replace the server start code
      if (content.includes("// Start the server\nserver.listen();")) {
        content = content.replace(
          "// Start the server\nserver.listen();",
          httpCode
        );
      } else if (content.includes("server.listen().then")) {
        // Extract the existing server.listen() code and append HTTP server
        content = content.replace(
          /(server\.listen\(\)\.then\([^}]+\}\);(?:\s*}\)\.catch\([^}]+\};\s*)?)/s,
          "$1\n" + httpCode
        );
      }
    }
    
    // Write the updated content
    fs.writeFileSync(serverPath, content);
    console.log('  Updated ' + packageName + ' with HTTP interface');
  } else {
    console.log('  ' + packageName + ' not found');
  }
});

console.log('HTTP interfaces added to all servers!');