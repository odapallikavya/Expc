import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AuthService, LoginCredentials } from '@/services/authService';
import { getUserDetailsFromStorage, clearUserDetailsFromStorage } from '@/services/userService';
import { UserDetails } from '@/types/auth';

interface Session {
  sessionId: string;
  jwtToken: string;
  userId: string;
  userRole: string;
  expiresAt: number;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  session: Session | null;
  userDetails: UserDetails | null;
  login: (credentials: LoginCredentials) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  getAuthHeaders: () => { [key: string]: string };
  refreshUserDetails: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);

  // Check for existing session on mount
  useEffect(() => {
    const checkExistingSession = () => {
      const storedSession = localStorage.getItem('expertclaims_session');
      if (storedSession) {
        try {
          const parsedSession: Session = JSON.parse(storedSession);
          const now = Date.now();
          
          if (parsedSession.expiresAt > now) {
            setSession(parsedSession);
            setIsAuthenticated(true);
            
            // Load user details from storage if available
            const storedUserDetails = getUserDetailsFromStorage();
            if (storedUserDetails) {
              setUserDetails(storedUserDetails);
            }
          } else {
            // Session expired, clear it
            localStorage.removeItem('expertclaims_session');
            clearUserDetailsFromStorage();
          }
        } catch (error) {
          console.error('Error parsing stored session:', error);
          localStorage.removeItem('expertclaims_session');
          clearUserDetailsFromStorage();
        }
      }
      setIsLoading(false);
    };

    checkExistingSession();
  }, []);

  const login = async (credentials: LoginCredentials): Promise<{ success: boolean; message?: string }> => {
    try {
      console.log('Login attempt:', { email: credentials.email, password: credentials.password, otp: credentials.otp });
      
      // Use the AuthService for authentication
      const result = await AuthService.login(credentials);

      // Check if the response has a status code and it's not 200
      if (result.statusCode && result.statusCode !== 200) {
        console.log('Login failed with status code:', result.statusCode);
        return { 
          success: false, 
          message: result.message || 'Error in workflow' 
        };
      }

      if (result.success && result.sessionId && result.jwtToken && result.userId && result.userRole) {
        console.log('Login successful');
        const session: Session = {
          sessionId: result.sessionId,
          jwtToken: result.jwtToken,
          userId: result.userId,
          userRole: result.userRole,
          expiresAt: result.expiresAt || (Date.now() + (24 * 60 * 60 * 1000)) // 24 hours
        };
        
        setSession(session);
        setIsAuthenticated(true);
        localStorage.setItem('expertclaims_session', JSON.stringify(session));
        
        // Fetch user details after successful login
        try {
          const userDetailsResult = await AuthService.getUserProfile(credentials.email);
          
          // Check status code for user details fetch as well
          if (userDetailsResult.statusCode && userDetailsResult.statusCode !== 200) {
            console.log('User details fetch failed with status code:', userDetailsResult.statusCode);
            // Don't fail the login, just log the error
            console.error('Failed to fetch user details:', userDetailsResult.message);
          } else if (userDetailsResult.success && userDetailsResult.data) {
            setUserDetails(userDetailsResult.data);
          }
        } catch (error) {
          console.error('Error fetching user details after login:', error);
        }
        
        return { success: true, message: 'Login successful' };
      } else {
        console.log('Login failed:', result.message);
        return { success: false, message: result.message || 'Invalid credentials' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'Error in workflow' };
    }
  };

  const logout = () => {
    setSession(null);
    setIsAuthenticated(false);
    setUserDetails(null);
    localStorage.removeItem('expertclaims_session');
    clearUserDetailsFromStorage();
    
    // Clear customer session details if user was a customer
    AuthService.clearCustomerSessionDetails();
  };

  const refreshUserDetails = async (): Promise<void> => {
    if (!session) return;
    
    try {
      // Get user details from the session or user details
      const userEmail = userDetails?.email || session.userId;
      if (!userEmail) {
        console.error('No user email available for refreshing details');
        return;
      }
      
      const result = await AuthService.getUserProfile(userEmail);
      
      // Check status code
      if (result.statusCode && result.statusCode !== 200) {
        console.log('User details refresh failed with status code:', result.statusCode);
        console.error('Failed to refresh user details:', result.message);
        return;
      }
      
      if (result.success && result.data) {
        setUserDetails(result.data);
      }
    } catch (error) {
      console.error('Error refreshing user details:', error);
    }
  };

  const getAuthHeaders = (): { [key: string]: string } => {
    if (!session) {
      return {};
    }
    
    return {
      'Authorization': `Bearer ${session.jwtToken}`,
      'X-Session-ID': session.sessionId,
      'Content-Type': 'application/json'
    };
  };

  const value: AuthContextType = {
    isAuthenticated,
    isLoading,
    session,
    userDetails,
    login,
    logout,
    getAuthHeaders,
    refreshUserDetails
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
