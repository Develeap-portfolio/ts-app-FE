# syntax=docker/dockerfile:1

# Stage 1: Build stage
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Run unit tests with proper TypeScript support
RUN echo "Running unit tests..." && \
    NODE_ENV=test npm test -- --ci --runInBand || \
    (echo "Tests failed! Build aborted." && exit 1)

# Build the application with webpack
RUN npm run build

# Create health check file directly in dist with version from package.json
RUN echo '{"status":"healthy","timestamp":"'$(date -u +"%Y-%m-%dT%H:%M:%SZ")'","version":"'$(node -p "require('./package.json').version")'"}' > dist/health.json

# Create a version.json file for frontend consumption
RUN echo '{"version":"'$(node -p "require('./package.json').version")'","buildTime":"'$(date -u +"%Y-%m-%dT%H:%M:%SZ")'"}' > dist/version.json

# Stage 2: Run stage
FROM nginx:alpine AS production

# Install envsubst utility
RUN apk add --no-cache bash

# Copy the built files from build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Copy package.json for reference
COPY --from=build /app/package.json /usr/share/nginx/html/package.json

# Copy nginx template
COPY nginx.conf /etc/nginx/templates/default.conf.template

# Copy startup script
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Expose port 80
EXPOSE 80

# Start nginx with environment variable substitution
ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]
