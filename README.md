# EUMCPHUB

A collection of EU-compliant Model Context Protocol Servers for sovereign digital public services.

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