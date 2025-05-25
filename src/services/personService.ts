import axios from 'axios';
import { Person } from '../types/Person';
import { config } from '../config';

// Define response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
}

// Helper to build URLs
const buildUrl = (path: string): string => {
  // Always use the full URL from config
  const url = `${config.apiUrl}${path}`;
  console.log('Building URL:', url, 'Config API URL:', config.apiUrl);
  return url;
};

// Configure axios defaults
axios.defaults.headers.common['Content-Type'] = 'application/json';
axios.defaults.timeout = 30000; // 30 seconds timeout

export const getPersons = async (): Promise<ApiResponse<Person[]>> => {
  try {
    const url = buildUrl('/person');
    console.log('Fetching persons from:', url);
    
    const response = await axios.get(url);
    console.log('GET response:', response.data);
    
    return {
      success: true,
      data: response.data,
      message: 'Persons fetched successfully'
    };
  } catch (error) {
    console.error('Error fetching persons:', error);
    
    if (axios.isAxiosError(error) && error.response) {
      return {
        success: false,
        message: `Server error: ${error.response.status} - ${error.response.statusText}`
      };
    }
    
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
};

export const addPerson = async (person: Person): Promise<ApiResponse<Person>> => {
  try {
    // Generate a unique ID if not provided
    const personWithId = {
      ...person,
      id: person.id || `new-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    };
    
    // Use the ID in the URL for creation
    const url = buildUrl(`/person/${personWithId.id}`);
    console.log('Adding person:', personWithId, 'to URL:', url);
    
    const response = await axios.post(url, personWithId, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('POST response:', response.data);
    
    return {
      success: true,
      data: response.data,
      message: 'Person added successfully'
    };
  } catch (error) {
    console.error('Error adding person:', error);
    
    if (axios.isAxiosError(error) && error.response) {
      // Handle specific error codes
      if (error.response.status === 405) {
        return {
          success: false,
          message: 'The server does not allow POST requests to this endpoint'
        };
      }
      
      return {
        success: false,
        message: `Server error: ${error.response.status} - ${error.response.statusText}`
      };
    }
    
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
};

export const deletePerson = async (id: string): Promise<ApiResponse<void>> => {
  try {
    const url = buildUrl(`/person/${id}`);
    console.log('Deleting person with ID:', id, 'URL:', url);
    
    const response = await axios.delete(url);
    console.log('DELETE response:', response.status);
    
    return {
      success: true,
      message: 'Person deleted successfully'
    };
  } catch (error) {
    console.error('Error deleting person:', error);
    
    if (axios.isAxiosError(error) && error.response) {
      // Handle specific error codes
      if (error.response.status === 404) {
        return {
          success: false,
          message: 'Person not found'
        };
      } else if (error.response.status === 503) {
        return {
          success: false,
          message: 'Service unavailable. Please try again later.'
        };
      }
      
      return {
        success: false,
        message: `Server error: ${error.response.status} - ${error.response.statusText}`
      };
    }
    
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Unknown error occurred'
    };
  }
};
