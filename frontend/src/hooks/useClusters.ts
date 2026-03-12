import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clusterApi } from '../api/clusters';
import type { ClusterCreateRequest, ClusterUpdateRequest } from '../types/cluster';

export function useClusters() {
  return useQuery({
    queryKey: ['clusters'],
    queryFn: clusterApi.list,
    refetchInterval: 30000,
  });
}

export function useCluster(id: string) {
  return useQuery({
    queryKey: ['clusters', id],
    queryFn: () => clusterApi.get(id),
    enabled: !!id,
  });
}

export function useClusterOptions() {
  return useQuery({
    queryKey: ['cluster-options'],
    queryFn: clusterApi.getOptions,
  });
}

export function useCreateCluster() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ClusterCreateRequest) => clusterApi.create(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clusters'] }),
  });
}

export function useUpdateCluster(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ClusterUpdateRequest) => clusterApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clusters'] });
      queryClient.invalidateQueries({ queryKey: ['clusters', id] });
    },
  });
}

export function useDeleteCluster() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => clusterApi.delete(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['clusters'] }),
  });
}
