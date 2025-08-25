import { UserDetails, UserDetailsResponse } from '@/types/auth';

const API_BASE_URL = 'https://n8n.srv952553.hstgr.cloud/webhook';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndyYm5sdmdlY3pueXFlbHJ5amVxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5MDY3ODYsImV4cCI6MjA3MDQ4Mjc4Nn0.Ssi2327jY_9cu5lQorYBdNjJJBWejz91j_kCgtfaj0o';

export const getUserDetails = async (email: string): Promise<UserDetailsResponse> => {
  try {
    console.log('Fetching user details for email:', email);
    
    const response = await fetch(`${API_BASE_URL}/getuserdetails?email=${encodeURIComponent(email)}`, {
      method: 'GET',
      headers: {
        'Content-Profile': 'expc',
        'apikey': API_KEY,
        'Accept-Profile': 'expc',
        'session_id': '17e7ab32-86ad-411e-8ee3-c4a09e6780f7',
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    console.log('User details API response status:', response.status);
    console.log('User details API response headers:', response.headers);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('User details API error response:', errorText);
      throw new Error(`Failed to fetch user details: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('User details API response data:', data);

    // Store user details in localStorage
    localStorage.setItem('expertclaims_user_details', JSON.stringify(data));

    return {
      success: true,
      data: data as UserDetails,
      message: 'User details fetched successfully'
    };

  } catch (error) {
    console.error('Error fetching user details:', error);
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to fetch user details'
    };
  }
};

export const getUserDetailsFromStorage = (): UserDetails | null => {
  try {
    const stored = localStorage.getItem('expertclaims_user_details');
    if (stored) {
      return JSON.parse(stored) as UserDetails;
    }
    return null;
  } catch (error) {
    console.error('Error parsing stored user details:', error);
    localStorage.removeItem('expertclaims_user_details');
    return null;
  }
};

export const getWebhookResponseFromStorage = (): any => {
  try {
    const stored = localStorage.getItem('expertclaims_user_details');
    if (stored) {
      return JSON.parse(stored);
    }
    return null;
  } catch (error) {
    console.error('Error parsing stored webhook response:', error);
    localStorage.removeItem('expertclaims_user_details');
    return null;
  }
};

export const clearUserDetailsFromStorage = (): void => {
  localStorage.removeItem('expertclaims_user_details');
};
