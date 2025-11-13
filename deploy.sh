#!/bin/bash

# EU MCP Servers Deployment Script

# Build all servers
echo "Building all MCP servers..."
npm run build:all

if [ $? -ne 0 ]; then
  echo "Build failed. Exiting."
  exit 1
fi

# Start all servers
echo "Starting all MCP servers..."
npm run start:all