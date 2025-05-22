#!/bin/bash
set -e

# Replace environment variables in the nginx config
envsubst '${API_URL}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

# Make sure setup.sh is not being run here
# ./setup.sh

# Execute the CMD
exec "$@"
