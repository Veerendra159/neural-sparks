import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8000';
const API_KEY = process.env.REACT_APP_API_KEY;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  },
  timeout: 30000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.data);
    return response;
  },
  (error) => {
    console.error('Response error:', error);
    if (error.response?.status === 401) {
      console.error('Unauthorized - Invalid API Key');
    } else if (error.response?.status === 500) {
      console.error('Server error - Backend service unavailable');
    }
    return Promise.reject(error);
  }
);

// API Service Methods
export const reviewCode = async (code, language = 'python') => {
  try {
    const response = await apiClient.post('/api/review', {
      code,
      language,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Code review failed');
  }
};

export const analyzeCode = async (code, language = 'python') => {
  try {
    const response = await apiClient.post('/api/analyze', {
      code,
      language,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Code analysis failed');
  }
};

export const optimizeCode = async (code, language = 'python', optimizationType = 'performance') => {
  try {
    const response = await apiClient.post('/api/optimize', {
      code,
      language,
      optimization_type: optimizationType,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Code optimization failed');
  }
};

export const detectLanguage = async (code) => {
  try {
    const response = await apiClient.post('/api/detect-language', {
      code,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.detail || 'Language detection failed');
  }
};

export const getHealthStatus = async () => {
  try {
    const response = await apiClient.get('/health');
    return response.data;
  } catch (error) {
    throw new Error('Backend service is not available');
  }
};

export default apiClient;