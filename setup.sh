#!/bin/bash

echo "Starting setup..."

# Ensure dist directory exists
mkdir -p dist

# Set correct permissions for nginx
echo "Setting permissions on dist directory..."
chmod -R 755 dist

# Create a default index.html if it doesn't exist
if [ ! -f dist/index.html ]; then
  echo "Creating default index.html..."
  cat > dist/index.html << EOF
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Person Manager</title>
</head>
<body>
    <h1>Person Manager</h1>
    <p>Welcome to the Person Manager application.</p>
    <div id="app"></div>
    <script src="bundle.js"></script>
</body>
</html>
EOF
fi

# Create a test file to verify nginx can serve files
echo "Creating test.html..."
cat > dist/test.html << EOF
<!DOCTYPE html>
<html>
<head>
    <title>Test Page</title>
</head>
<body>
    <h1>Test Page</h1>
    <p>If you can see this, nginx is serving files correctly.</p>
</body>
</html>
EOF

echo "Setup complete. Now run the following commands:"
echo "docker-compose down"
echo "docker-compose up -d"
echo ""
echo "Then try accessing:"
echo "http://localhost/test.html"
echo ""
echo "If you still get a forbidden error, run this to check the logs:"
echo "docker-compose logs frontend"