#!/bin/bash
set -e

# Create a runtime config file with the current environment variables
echo "window.RUNTIME_CONFIG = { API_URL: '${API_URL:-https://talcrmapp.servehttp.com}' };" > /usr/share/nginx/html/runtime-config.js

# Replace environment variables in the nginx config
envsubst '${API_URL}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

# Log configuration for debugging
echo "Using API_URL: ${API_URL:-https://talcrmapp.servehttp.com}"
echo "Runtime config created at: /usr/share/nginx/html/runtime-config.js"
echo "Nginx config created at: /etc/nginx/conf.d/default.conf"

# Execute the CMD
exec "$@"
