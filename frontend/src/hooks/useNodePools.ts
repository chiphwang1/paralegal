import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { nodePoolApi } from '../api/nodePools';
import type { NodePoolCreateRequest, NodePoolUpdateRequest } from '../types/nodePool';

export function useNodePools(clusterId?: string) {
  return useQuery({
    queryKey: ['node-pools', clusterId],
    queryFn: () => nodePoolApi.list(clusterId),
    refetchInterval: 30000,
  });
}

export function useNodePool(id: string) {
  return useQuery({
    queryKey: ['node-pools', 'detail', id],
    queryFn: () => nodePoolApi.get(id),
    enabled: !!id,
  });
}

export function useNodePoolOptions() {
  return useQuery({
    queryKey: ['node-pool-options'],
    queryFn: nodePoolApi.getOptions,
  });
}

export function useCreateNodePool() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: NodePoolCreateRequest) => nodePoolApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['node-pools'] }),
  });
}

export function useUpdateNodePool(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: NodePoolUpdateRequest) => nodePoolApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['node-pools'] });
      queryClient.invalidateQueries({ queryKey: ['node-pools', 'detail', id] });
    },
  });
}

export function useDeleteNodePool() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => nodePoolApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['node-pools'] }),
  });
}
