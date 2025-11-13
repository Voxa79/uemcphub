const fs = require('fs');
const path = require('path');

// Expected port mapping
const expectedPorts = {
  'mcp-manufacturing-data': 8010,
  'mcp-genomic-data': 8012,
  'mcp-eidas-auth': 8001,
  'mcp-gdpr-compliance': 8007,
  'mcp-eu-compliance-check': 8002,
  'mcp-eu-data-sovereignty': 8003,
  'mcp-galileo-integration': 8004,
  'mcp-copernicus-integration': 8005,
  'mcp-eudat-integration': 8006,
  'mcp-ai-act-documentation': 8008,
  'mcp-dsa-dma-reporting': 8009,
  'mcp-connected-vehicle': 8011,
  'mcp-medical-imaging': 8013,
  'mcp-public-admin': 8014,
  'mcp-digital-skills': 8015,
  'mcp-digital-mobility': 8016,
  'mcp-virtual-worlds': 8017
};

// Get all server directories
const packagesDir = path.join(__dirname, '..', 'packages');
const serverDirs = fs.readdirSync(packagesDir).filter(dir => dir.startsWith('mcp-'));

console.log('Verifying ports in server files...\n');

let allCorrect = true;

serverDirs.forEach(dir => {
  const serverFile = path.join(packagesDir, dir, 'src', 'server.ts');
  
  if (fs.existsSync(serverFile)) {
    const content = fs.readFileSync(serverFile, 'utf8');
    
    // Check if the file has an HTTP server
    if (content.includes('http.createServer')) {
      // Extract the PORT declaration
      const portMatch = content.match(/const PORT = (\d+);/);
      
      if (portMatch) {
        const actualPort = parseInt(portMatch[1]);
        const expectedPort = expectedPorts[dir];
        
        if (actualPort === expectedPort) {
          console.log(`✓ ${dir}: Port ${actualPort} (correct)`);
        } else {
          console.log(`✗ ${dir}: Port ${actualPort} (expected ${expectedPort})`);
          allCorrect = false;
        }
      } else {
        console.log(`? ${dir}: No PORT declaration found`);
        allCorrect = false;
      }
    } else {
      console.log(`- ${dir}: No HTTP server configured`);
    }
  }
});

console.log(`\nPort verification ${allCorrect ? 'PASSED' : 'FAILED'}.`);