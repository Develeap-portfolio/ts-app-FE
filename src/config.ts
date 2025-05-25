// Get API URL from runtime config if available
const getRuntimeConfig = () => {
  if (typeof window !== 'undefined' && window.RUNTIME_CONFIG) {
    return window.RUNTIME_CONFIG;
  }
  return {};
};

// Import version from package.json
import packageJson from '../package.json';

// Environment variables with fallbacks
export const config = {
  // Use runtime config, environment variable, or default
  apiUrl: getRuntimeConfig().API_URL || 
          (typeof process !== 'undefined' && process.env.API_URL) || 
          'https://talcrmapp.servehttp.com',
  // Version information
  version: packageJson.version,
  buildTime: new Date().toISOString(), // Default value, will be updated in browser
};

// Only run in browser environment
if (typeof window !== 'undefined') {
  // Use a function to avoid immediate execution during import
  const loadVersionInfo = () => {
    window.fetch('/version.json')
      .then(response => response.json())
      .then(data => {
        if (data.buildTime) {
          config.buildTime = data.buildTime;
        }
        console.log(`App version: ${config.version}, built at: ${config.buildTime || 'unknown'}`);
      })
      .catch(error => {
        console.warn('Could not load version information:', error);
      });
  };
  
  // Execute after DOM is loaded
  if (document.readyState === 'complete') {
    loadVersionInfo();
  } else {
    window.addEventListener('DOMContentLoaded', loadVersionInfo);
  }
}

console.log('Using API URL:', config.apiUrl);
