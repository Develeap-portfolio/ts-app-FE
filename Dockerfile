# syntax=docker/dockerfile:1

# Stage 1: Build stage
FROM node:18-alpine AS build

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
RUN npm install

# Copy source code (excluding node_modules and dist via .dockerignore)
COPY . .

# Build the application with webpack
RUN npm run build

# Stage 2: Run stage
FROM nginx:alpine AS production

# Install envsubst utility
RUN apk add --no-cache bash

# Copy the built files from build stage
COPY --from=build /app/dist /usr/share/nginx/html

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
