import { Store } from '../../Redux/Store';

// API Base URL
const API_BASE = 'http://83.228.192.248:5050/api';

/**
 * Get current bearer token from Redux store
 */
const getBearerToken = () => {
  const state = Store.getState();
  return state?.Auth?.initialtoken;
};

/**
 * Make HTTP request with automatic bearer token
 */
const request = async (endpoint, options = {}) => {
  const token = getBearerToken();
  
  // Debug token availability
  if (!token) {
    console.warn('⚠️ No bearer token available for API request:', endpoint);
  } else {
    console.log('🔑 Bearer token available for:', endpoint, '- Token length:', token.length);
  }
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  try {
    console.log('🌐 Making API request to:', `${API_BASE}${endpoint}`);
    const response = await fetch(`${API_BASE}${endpoint}`, config);
    
    // Log response status
    console.log(`📡 API Response: ${response.status} ${response.statusText} for ${endpoint}`);
    
    const data = await response.json();
    
    if (!response.ok) {
      // Enhanced error logging for 401s
      if (response.status === 401) {
        console.error('🚫 Authentication failed for:', endpoint);
        console.error('🔍 Token present:', !!token);
        console.error('📋 Response data:', data);
      }
      throw new Error(data.message || `API request failed with status ${response.status}`);
    }
    
    console.log('✅ API Success:', endpoint);
    return data;
  } catch (error) {
    console.error('❌ API Error for', endpoint, ':', error.message);
    console.error('❌ Full API error details:', {
      endpoint: endpoint,
      method: config.method || 'GET',
      headers: config.headers,
      body: config.body,
      errorMessage: error.message,
      errorStack: error.stack,
      tokenPresent: !!token,
      tokenLength: token ? token.length : 0
    });
    throw error;
  }
};

// HTTP Methods - Simple Functions
export const apiGet = (endpoint) => {
  return request(endpoint, { method: 'GET' });
};

export const apiPost = (endpoint, data) => {
  return request(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
};

export const apiPut = (endpoint, data) => {
  return request(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
};

export const apiDelete = (endpoint) => {
  return request(endpoint, { method: 'DELETE' });
};

// Export token getter for direct use
export { getBearerToken };

// Example usage:
// const data = await apiGet('/journeys');
// const result = await apiPost('/journey/start', { journeyId: 123 });