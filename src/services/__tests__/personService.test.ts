import axios from 'axios';
import { getPersons, addPerson } from '../personService';

// Mock axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('personService', () => {
  const API_URL = 'https://talcrmapp.servehttp.com';
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('getPersons', () => {
    it('should fetch persons successfully', async () => {
      const mockPersons = [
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
});
