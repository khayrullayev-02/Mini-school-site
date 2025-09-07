import { createClient } from 'npm:@supabase/supabase-js';
import { projectId, publicAnonKey } from './info';

const supabaseUrl = `https://${projectId}.supabase.co`;
const supabaseAnonKey = publicAnonKey;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// API helper function
export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
  const accessToken = localStorage.getItem('access_token');
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': accessToken ? `Bearer ${accessToken}` : `Bearer ${publicAnonKey}`,
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-82ca0507${endpoint}`,
      defaultOptions
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Request failed' }));
      throw new Error(errorData.error || `HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`API call to ${endpoint} failed:`, error);
    throw error;
  }
};