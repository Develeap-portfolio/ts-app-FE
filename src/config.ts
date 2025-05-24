// Get API URL from runtime config if available
const getRuntimeConfig = () => {
  if (typeof window !== 'undefined' && window.RUNTIME_CONFIG) {
    return window.RUNTIME_CONFIG;
  }
  return {};
};

// Environment variables with fallbacks
export const config = {
  // Use runtime config, environment variable, or default
  apiUrl: getRuntimeConfig().API_URL || 
          (typeof process !== 'undefined' && process.env.API_URL) || 
          'https://talcrmapp.servehttp.com',
};

console.log('Using API URL:', config.apiUrl);
