# eIDAS Authentication MCP Server

This is a Model Context Protocol (MCP) server that provides eIDAS authentication capabilities for EU-compliant digital public services.

## Features

- **eIDAS Certificate Verification**: Verifies eIDAS certificates for authentication
- **User Authentication**: Authenticates users with eIDAS certificates
- **EU Compliance**: Meets EU regulatory requirements for digital identity

## Tools

### verify_eidas_certificate
Verifies an eIDAS certificate for authentication

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "certificate": {
      "type": "string",
      "description": "The eIDAS certificate to verify"
    }
  },
  "required": ["certificate"]
}
```

### authenticate_user
Authenticates a user with eIDAS

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "certificate": {
      "type": "string",
      "description": "The user's eIDAS certificate"
    }
  },
  "required": ["certificate"]
}
```

## EU Compliance Features

- Supports eIDAS assurance levels (low, substantial, high)
- Certificate validation against trusted issuers
- Time-based certificate validity checking
- Configurable compliance settings

## Installation

```bash
npm install
npm run build
npm start
```

## Usage

The server will start and listen for MCP connections. It provides two tools for eIDAS authentication:

1. `verify_eidas_certificate` - Verifies an eIDAS certificate
2. `authenticate_user` - Authenticates a user with an eIDAS certificate

## Configuration

The server can be configured for different EU compliance requirements through the configuration file.