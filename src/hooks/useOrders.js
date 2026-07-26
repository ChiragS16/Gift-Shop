import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { orderApi } from '@/services/orderApi';

/** Create an order */
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => orderApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

/** Fetch all orders (admin) */
export function useOrders(params = {}) {
  return useQuery({
    queryKey: ['orders', params],
    queryFn: () => orderApi.getAll(params),
    select: (res) => res.data,
  });
}

/** Fetch a single order */
export function useOrder(id) {
  return useQuery({
    queryKey: ['order', id],
    queryFn: () => orderApi.getById(id),
    select: (res) => res.data,
    enabled: !!id,
  });
}

/** Update order status */
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }) => orderApi.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      queryClient.invalidateQueries({ queryKey: ['order'] });
    },
  });
}

/** Archive an order */
export function useArchiveOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => orderApi.archive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

/** Unarchive an order */
export function useUnarchiveOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => orderApi.unarchive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

/** Permanently delete an order */
export function useDeleteOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => orderApi.deleteOrder(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

/** Resend vendor email */
export function useResendVendorEmail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => orderApi.resendVendorEmail(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order'] });
    },
  });
}

/** Resend customer email */
export function useResendCustomerEmail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id) => orderApi.resendCustomerEmail(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['order'] });
    },
  });
}
