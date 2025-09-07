import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import type { CartItemWithProduct, InsertCartItem } from '@shared/schema';

export function useCart() {
  const queryClient = useQueryClient();

  const { data: cartItems = [], isLoading, refetch } = useQuery<CartItemWithProduct[]>({
    queryKey: ['/api/cart'],
    staleTime: 0,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
  });

  const addToCartMutation = useMutation({
    mutationFn: async (data: Omit<InsertCartItem, 'sessionId'>) => {
      return await apiRequest('/api/cart', 'POST', data);
    },
    onSuccess: async () => {
      // Force immediate refetch instead of just invalidating
      await refetch();
      await queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const updateCartMutation = useMutation({
    mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
      return await apiRequest(`/api/cart/${id}`, 'PATCH', { quantity });
    },
    onSuccess: async () => {
      await refetch();
      await queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const removeFromCartMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest(`/api/cart/${id}`, 'DELETE');
    },
    onSuccess: async () => {
      await refetch();
      await queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  const clearCartMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest('/api/cart', 'DELETE');
    },
    onSuccess: async () => {
      await refetch();
      await queryClient.invalidateQueries({ queryKey: ['/api/cart'] });
    },
  });

  return {
    items: cartItems,
    isLoading,
    addToCart: addToCartMutation.mutate,
    updateCart: updateCartMutation.mutate,
    removeFromCart: removeFromCartMutation.mutate,
    clearCart: clearCartMutation.mutate,
    isAdding: addToCartMutation.isPending,
    isUpdating: updateCartMutation.isPending,
    isRemoving: removeFromCartMutation.isPending,
    isClearing: clearCartMutation.isPending,
    totalItems: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: cartItems.reduce((sum, item) => sum + (parseFloat(item.product.price) * item.quantity), 0),
  };
}
