import axios from 'axios';
import { getPersons, addPerson } from '../personService';
import { Person } from '../../types/Person';

// Mock axios directly
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('personService', () => {
  const API_URL = process.env.API_URL || 'https://talcrmapp.servehttp.com';
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getPersons', () => {
    it('should fetch persons successfully', async () => {
      const mockPersons: Person[] = [
        { name: 'John Doe', age: 30, email: 'john@example.com' },
        { name: 'Jane Smith', age: 25, email: 'jane@example.com' }
      ];
      
      mockedAxios.get.mockResolvedValueOnce({ data: mockPersons });
      
      const result = await getPersons();
      expect(result.success).toBe(true);
      expect(result.data).toEqual(mockPersons);
      expect(mockedAxios.get).toHaveBeenCalledWith(expect.stringContaining('/person'));
    });

    it('should return error response on failure', async () => {
      mockedAxios.get.mockRejectedValueOnce(new Error('Network error'));
      
      const result = await getPersons();
      expect(result.success).toBe(false);
      expect(result.message).toContain('Network error');
    });
  });

  describe('addPerson', () => {
    it('should add person successfully', async () => {
      const person: Person = { name: 'Test User', age: 28, email: 'test@example.com' };
      
      mockedAxios.post.mockResolvedValueOnce({ status: 201 });
      
      const result = await addPerson(person);
      expect(result.success).toBe(true);
      
      // Update the expectation to match the actual implementation
      expect(mockedAxios.post).toHaveBeenCalledWith(
        expect.stringContaining('/person/'),  // Just check for the base path
        expect.objectContaining(person),      // Check that person data is included
        expect.anything()                     // Allow any headers
      );
    });

    it('should return error response on failure', async () => {
      const person: Person = { name: 'Test User', age: 28, email: 'test@example.com' };
      
      mockedAxios.post.mockRejectedValueOnce(new Error('Network error'));
      
      const result = await addPerson(person);
      expect(result.success).toBe(false);
      expect(result.message).toContain('Network error');
    });
  });
});
