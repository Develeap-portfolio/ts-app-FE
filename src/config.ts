// Environment variables with fallbacks
export const config = {
  // Use environment variable API_URL if available, otherwise use relative URLs
  apiUrl: typeof process !== 'undefined' && process.env.API_URL 
    ? process.env.API_URL 
    : '', // Empty string for relative URLs when using webpack dev server proxy
};
