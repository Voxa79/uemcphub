# EU Compliance Check MCP Server

This is a Model Context Protocol (MCP) server that provides compliance checking capabilities for EU regulations including GDPR, AI Act, and Digital Services Act.

## Features

- **GDPR Compliance Checking**: Verifies data processing activities against GDPR requirements
- **AI Act Compliance Validation**: Validates AI systems against EU AI Act requirements
- **DSA Compliance Checking**: Checks digital services against Digital Services Act requirements
- **EU Regulatory Compliance**: Meets EU regulatory requirements for digital public services

## Tools

### check_gdpr_compliance
Checks GDPR compliance for data processing activities

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "activity": {
      "type": "string",
      "description": "The data processing activity to check"
    },
    "dataCategories": {
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  },
  "required": ["activity", "dataCategories"]
}
```

### validate_ai_act_compliance
Validates compliance with the EU AI Act

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "systemType": {
      "type": "string",
      "description": "The type of AI system"
    },
    "riskLevel": {
      "type": "string",
      "description": "The risk level of the AI system"
    }
  },
  "required": ["systemType", "riskLevel"]
}
```

### check_dsa_compliance
Checks compliance with the Digital Services Act

**Input Schema:**
```json
{
  "type": "object",
  "properties": {
    "serviceType": {
      "type": "string",
      "description": "The type of digital service"
    },
    "hasContentModeration": {
      "type": "boolean",
      "description": "Whether the service has content moderation"
    }
  },
  "required": ["serviceType", "hasContentModeration"]
}
```

## EU Compliance Features

- GDPR compliance checking with recommendations
- AI Act validation for different risk levels
- DSA compliance for various digital service types
- Configurable compliance settings

## Installation

```bash
npm install
npm run build
npm start
```

## Usage

The server will start and listen for MCP connections. It provides three tools for EU compliance checking:

1. `check_gdpr_compliance` - Checks GDPR compliance for data processing activities
2. `validate_ai_act_compliance` - Validates AI systems against EU AI Act requirements
3. `check_dsa_compliance` - Checks digital services against Digital Services Act requirements

## Configuration

The server can be configured for different EU compliance requirements through the configuration file.