<img src="./public/logo.png" width="68" alt="EUMCPHUB logo"/>

# EU MCP Hub - Sovereign Digital Public Services

EUMCPHUB is an innovative platform designed to host a community-driven directory of EU-compliant Model Context Protocol (MCP) servers. This platform empowers developers to discover exceptional tools while offering a streamlined process for sharing sovereign digital public services for the European Union.

**🚀 The servers here enable MCP clients like 5ire to install and run directly.**

## Services Included

1. **Manufacturing Data APIs Server** (Port 8010)
2. **Genomic Data APIs Server** (Port 8012)
3. **eIDAS Authentication Server** (Port 8001)
4. **GDPR Compliance Server** (Port 8007)
5. **EU Compliance Check Server** (Port 8002)
6. **EU Data Sovereignty Server** (Port 8003)
7. **Galileo Integration Server** (Port 8004)
8. **Copernicus Integration Server** (Port 8005)
9. **EUDAT Integration Server** (Port 8006)
10. **AI Act Documentation Server** (Port 8008)
11. **DSA DMA Reporting Server** (Port 8009)
12. **Connected Vehicle Server** (Port 8011)
13. **Medical Imaging Server** (Port 8013)
14. **Public Administration Server** (Port 8014)
15. **Digital Skills Server** (Port 8015)
16. **Digital Mobility Server** (Port 8016)
17. **Virtual Worlds Server** (Port 8017)
18. **Gateway Server** (Port 8000)

## Contribution Guidelines

All registered MCP servers are maintained in the centralized repository located at `/public/servers.json`. Developers can submit new server configurations through GitHub pull requests (PRs).

### Configuration Schema
```json
{
  "name": "Server Identifier",
  "key": "Unique alphanumeric identifier",
  "description": "Concise implementation overview",
  "command": "Execution environment specifier (e.g., uvx, npx, python, node)",
  "args": [
    "Required runtime arguments"
  ],
  "env": {
    "ENVIRONMENT_VARIABLE": "Value assignment"
  },
  "homepage": "Official documentation URL"
}
```

### Best Practices

1. **Field Organization**: Maintain alphabetical ordering for configuration keys
2. **Identifier Requirements**:
   - Must be a unique alphanumeric string starting with a letter
   - Strictly prohibits numeric prefixes
3. **Metadata Handling**:
   - Optional `name` field defaults to `key` display value
   - Environment variables and homepage URLs are supplementary fields

### User-Defined Parameters

For interactive parameter requirements, adhere to the standardized format:
```
{{paramName@paramType::paramDescription}}
```
This convention enables parameter extraction and presentation in client applications.

**Example Implementation**:
```json
{
  "name": "File System Access Control",
  "key": "FileSystem",
  "command": "npx",
  "description": "Enforces directory-level operation restrictions through specified arguments",
  "args": [
    "-y",
    "@modelcontextprotocol/server-filesystem",
    "{{dirs@list::directories you about to access. Include trailing slash}}"
  ],
  "homepage": "https://github.com/modelcontextprotocol/servers"
}
```
**Parameter Extraction**:
```json
{
  "name": "dirs",
  "type": "list",
  "description": "Directories you about to access. Include trailing slash"
}
```

**Field Constraints**:
- `paramName` must be unique within the server configuration
- Supported data types include string,list and number,make sure to use the right type!
- Descriptive text remains optional

## Prerequisites

- Node.js (v18 or higher)
- npm (v8 or higher)
- Docker (optional, for containerized deployment)

## Installation

```bash
npm install
```

## Building the Servers

```bash
npm run build:all
```

## Running the Servers

### Run all servers:

```bash
npm run start:all
```

### Run individual servers:

```bash
# Manufacturing Data Server
npm run start:manufacturing

# Genomic Data Server
npm run start:genomic

# eIDAS Authentication Server
npm run start:eidas

# GDPR Compliance Server
npm run start:gdpr

# And so on for other servers...
```

## Deployment

### Using Docker:

```bash
docker-compose up
```

### Using deployment scripts:

**On Linux/Mac:**
```bash
./deploy.sh
```

**On Windows:**
```powershell
.\deploy.ps1
```

## API Endpoints

Each server exposes the following RESTful API endpoints:

- `GET /tools` - List all available tools
- `POST /tools/{tool_name}` - Call a specific tool
- `GET /` - HTML documentation page

## Example Usage

### List available tools:

```bash
curl http://localhost:8010/tools
```

### Call a specific tool:

```bash
curl -X POST http://localhost:8010/tools/search_manufacturing_datasets \
  -H "Content-Type: application/json" \
  -d '{"query": "industrial production"}'
```

## Configuration

The servers are configured to run on specific ports in the 8000-8017 range to avoid conflicts with commonly used ports. Each server implements EU compliance standards including GDPR, eIDAS, and AI Act requirements.