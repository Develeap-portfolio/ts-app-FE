// Simple health check endpoint
// This file will be served statically

// Return a JSON response indicating the application is healthy
module.exports = {
  "status": "healthy",
  "timestamp": new Date().toISOString(),
  "version": "1.0.0"
};
