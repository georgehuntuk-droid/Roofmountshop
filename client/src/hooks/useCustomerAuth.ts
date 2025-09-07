import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useCartStore } from '@/store/cartStore';

export interface Customer {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  company?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  company?: string;
}

export function useCustomerAuth() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const refreshCart = useCartStore(state => state.refreshCart);

  // Get current customer data
  const { data: customer, isLoading, error } = useQuery<Customer>({
    queryKey: ['/api/auth/me'],
    retry: false,
  });

  // Login mutation
  const loginMutation = useMutation({
    mutationFn: async (loginData: LoginData) => {
      return apiRequest('POST', '/api/auth/login', loginData);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['/api/auth/me'], data);
      refreshCart(); // Refresh cart to merge session cart with customer cart
      toast({
        title: "Welcome back!",
        description: "Successfully logged in.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Login failed",
        description: error.message || "Invalid email or password.",
        variant: "destructive",
      });
    },
  });

  // Register mutation
  const registerMutation = useMutation({
    mutationFn: async (registerData: RegisterData) => {
      return apiRequest('POST', '/api/auth/register', registerData);
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['/api/auth/me'], data);
      refreshCart(); // Refresh cart to associate with new customer
      toast({
        title: "Welcome!",
        description: "Account created successfully.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Registration failed",
        description: error.message || "Failed to create account.",
        variant: "destructive",
      });
    },
  });

  // Logout mutation
  const logoutMutation = useMutation({
    mutationFn: async () => {
      return apiRequest('POST', '/api/auth/logout');
    },
    onSuccess: () => {
      queryClient.setQueryData(['/api/auth/me'], null);
      queryClient.clear(); // Clear all cached data
      refreshCart(); // Refresh cart to go back to session-based cart
      toast({
        title: "Goodbye!",
        description: "Successfully logged out.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Logout failed",
        description: error.message || "Failed to logout.",
        variant: "destructive",
      });
    },
  });

  return {
    customer,
    isLoading,
    isLoggedIn: !!customer && !error,
    login: loginMutation.mutate,
    loginLoading: loginMutation.isPending,
    register: registerMutation.mutate,
    registerLoading: registerMutation.isPending,
    logout: logoutMutation.mutate,
    logoutLoading: logoutMutation.isPending,
  };
}