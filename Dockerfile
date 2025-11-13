# Multi-stage build for MCP servers
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package.json ./
COPY packages/*/package.json ./packages/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build all packages
RUN npm run build:all

# Production stage
FROM node:18-alpine

WORKDIR /app

# Copy built files and dependencies
COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages

# Expose port for gateway
EXPOSE 3000

# Start all servers
CMD ["npm", "run", "start:all"]