// This file is automatically loaded by Jest
// Use proper import for Jest types
import 'jest';

// Mock fetch API for tests
global.fetch = jest.fn(() => 
  Promise.resolve({
    json: () => Promise.resolve({ version: '0.0.1', buildTime: '2023-01-01T00:00:00Z' }),
  } as Response)
);

// Mock window.RUNTIME_CONFIG
Object.defineProperty(window, 'RUNTIME_CONFIG', {
  value: { API_URL: 'https://test-api.example.com' },
  writable: true,
});
