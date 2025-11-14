# Deployment Instructions

## GitHub Pages Deployment

To deploy this project to GitHub Pages, follow these steps:

1. First, make sure you have built all the servers:
   ```bash
   npm run build:all
   ```

2. Switch to the gh-pages branch:
   ```bash
   git checkout gh-pages
   ```

3. Copy the built files and index.html to the root directory:
   ```bash
   # This step is handled automatically by the deployment script
   ```

4. Commit the changes:
   ```bash
   git add .
   git commit -m "Update GitHub Pages deployment"
   ```

5. Push to GitHub:
   ```bash
   git push origin gh-pages
   ```

6. Switch back to the master branch:
   ```bash
   git checkout master
   ```

## Automated Deployment

You can also use the automated deployment script:
```bash
node scripts/deploy-gh-pages.js
```

## Accessing the Deployed Site

After deployment, your site will be available at:
`https://[your-github-username].github.io/EUMCPHUB/`

## Configuration for Chat Integration

To configure the chat application to use these services instead of the local mcpsvr:

1. In the chat application configuration, replace the mcpsvr URL with the GitHub Pages URL
2. Update the service endpoints to point to the individual services on their respective ports
3. For example, instead of `http://localhost:3001/tools`, use `https://[your-github-username].github.io/EUMCPHUB:8010/tools`

## Service Ports

All services are configured to run on the following ports:
- Gateway: 8000
- eIDAS Authentication: 8001
- EU Compliance Check: 8002
- EU Data Sovereignty: 8003
- Galileo Integration: 8004
- Copernicus Integration: 8005
- EUDAT Integration: 8006
- GDPR Compliance: 8007
- AI Act Documentation: 8008
- DSA DMA Reporting: 8009
- Connected Vehicle: 8011
- Manufacturing Data: 8010
- Genomic Data: 8012
- Medical Imaging: 8013
- Public Administration: 8014
- Digital Skills: 8015
- Digital Mobility: 8016
- Virtual Worlds: 8017

## Using with 5ire MCP Client

To use these servers with the 5ire MCP client:

1. Start all servers locally:
   ```bash
   npm run start:all
   ```

2. In the 5ire application, go to the MCP server configuration
3. Add each server using the following format:
   - Name: [Server Name] (e.g., "EU Manufacturing Data")
   - Command: node
   - Arguments: packages/[package-name]/dist/server.js
   - Example for Manufacturing Data: packages/mcp-manufacturing-data/dist/server.js

4. The servers will be available at their respective ports for local testing