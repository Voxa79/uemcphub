# EU MCP Servers

A collection of EU-compliant Model Context Protocol Servers for sovereign digital public services.

## Services Included

1. **Manufacturing Data APIs Server** (Port 3001)
2. **Genomic Data APIs Server** (Port 3002)
3. **eIDAS Authentication Server** (Port 3009)
4. **GDPR Compliance Server** (Port 3015)
5. **EU Compliance Check Server** (Port 3010)
6. **EU Data Sovereignty Server** (Port 3011)
7. **Galileo Integration Server** (Port 3012)
8. **Copernicus Integration Server** (Port 3013)
9. **EUDAT Integration Server** (Port 3014)
10. **AI Act Documentation Server** (Port 3016)
11. **DSA DMA Reporting Server** (Port 3017)
12. **Connected Vehicle Server** (Port 3018)
13. **Medical Imaging Server** (Port 3019)
14. **Public Administration Server** (Port 3020)
15. **Digital Skills Server** (Port 3021)
16. **Digital Mobility Server** (Port 3022)
17. **Virtual Worlds Server** (Port 3023)
18. **Gateway Server** (Port 3000)

## Prerequisites

- Node.js (v18 or higher)
- npm (v8 or higher)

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
curl http://localhost:3001/tools
```

### Call a specific tool:

```bash
curl -X POST http://localhost:3001/tools/search_manufacturing_datasets \
  -H "Content-Type: application/json" \
  -d '{"query": "industrial production"}'
```

## Configuration

The servers are configured to run on specific ports as defined in the docker-compose.yml file. Each server implements EU compliance standards including GDPR, eIDAS, and AI Act requirements.