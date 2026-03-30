import { useMutation } from '@tanstack/react-query';
import { authApiClient } from '../../../api/client';
import { LoginRequest, LoginResponse } from '../types';

/**
 * 2. API Call function properly typed and mapped to a specific domain
 * It receives LoginRequest and guarantees it returns a standard LoginResponse typed object.
 */
const loginMutationFn = async (credentials: LoginRequest): Promise<LoginResponse> => {
  // Calling the separate Auth API Domain endpoint via our Axios client
  const response = await authApiClient.post<LoginResponse>('/auth/login', credentials);
  
  // Axios automatically maps your response to `response.data`.
  // Returning it cleanly for React Query parsing
  return response.data;
};

/**
 * 3. React Query Hook 
 */
export const useLogin = () => {
  return useMutation({
    mutationFn: loginMutationFn,
    onSuccess: (data) => {
      // Because `data` is mapped to LoginResponse, IntelliSense gives you:
      // data.success, data.data.token, data.data.user
      console.log('Login successful!', data.data.token);
    },
    onError: (error) => {
      // Standardize your errors as well via Axios interceptor and catch them here.
      console.error('Login failed', error);
    },
  });
};
