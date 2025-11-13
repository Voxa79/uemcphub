const fs = require('fs');
const path = require('path');

// Map of old ports to new ports
const portMapping = {
  '3001': '8010',  // manufacturing-data
  '3002': '8012',  // genomic-data
  '3009': '8001',  // eidas-auth
  '3010': '8002',  // eu-compliance-check
  '3011': '8003',  // eu-data-sovereignty
  '3012': '8004',  // galileo-integration
  '3013': '8005',  // copernicus-integration
  '3014': '8006',  // eudat-integration
  '3015': '8007',  // gdpr-compliance
  '3016': '8008',  // ai-act-documentation
  '3017': '8009',  // dsa-dma-reporting
  '3018': '8011',  // connected-vehicle
  '3019': '8013',  // medical-imaging
  '3020': '8014',  // public-admin
  '3021': '8015',  // digital-skills
  '3022': '8016',  // digital-mobility
  '3023': '8017'   // virtual-worlds
};

// Get all server directories
const packagesDir = path.join(__dirname, '..', 'packages');
const serverDirs = fs.readdirSync(packagesDir).filter(dir => dir.startsWith('mcp-'));

let updatedFiles = 0;

serverDirs.forEach(dir => {
  const serverFile = path.join(packagesDir, dir, 'src', 'server.ts');
  
  if (fs.existsSync(serverFile)) {
    let content = fs.readFileSync(serverFile, 'utf8');
    let updated = false;
    
    // Update port comments
    Object.keys(portMapping).forEach(oldPort => {
      const newPort = portMapping[oldPort];
      const commentRegex = new RegExp(`// Start HTTP server on port ${oldPort}`, 'g');
      if (commentRegex.test(content)) {
        content = content.replace(commentRegex, `// Start HTTP server on port ${newPort}`);
        updated = true;
      }
    });
    
    // Update PORT declarations
    Object.keys(portMapping).forEach(oldPort => {
      const newPort = portMapping[oldPort];
      const portRegex = new RegExp(`const PORT = ${oldPort};`, 'g');
      if (portRegex.test(content)) {
        content = content.replace(portRegex, `const PORT = ${newPort};`);
        updated = true;
      }
    });
    
    // Write updated content if changes were made
    if (updated) {
      fs.writeFileSync(serverFile, content, 'utf8');
      console.log(`Updated ports in ${dir}/src/server.ts`);
      updatedFiles++;
    }
  }
});

console.log(`\nUpdated ports in ${updatedFiles} server files.`);
console.log('\nPort mapping applied:');
Object.keys(portMapping).forEach(oldPort => {
  console.log(`  ${oldPort} -> ${portMapping[oldPort]}`);
});