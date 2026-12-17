# Use node base image
FROM node:20-slim AS base
WORKDIR /app

# Copy root configs
COPY package.json ./
COPY apps/frontend/package.json ./apps/frontend/
COPY apps/admin-dashboard/package.json ./apps/admin-dashboard/
COPY services/api-gateway/package.json ./services/api-gateway/
COPY services/application/package.json ./services/application/
COPY services/data-access/package.json ./services/data-access/

# Install dependencies
RUN npm install --ignore-scripts --legacy-peer-deps

# Copy rest of the files
COPY . .

# Build apps
# RUN npm run build --workspaces

EXPOSE 3000 3001 4000

CMD ["npm", "run", "dev:frontend"]
