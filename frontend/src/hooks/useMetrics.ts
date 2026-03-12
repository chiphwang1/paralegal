import { useQuery } from '@tanstack/react-query';
import { monitoringApi } from '../api/monitoring';

export function useClusterHealth(clusterId: string) {
  return useQuery({
    queryKey: ['cluster-health', clusterId],
    queryFn: () => monitoringApi.getHealth(clusterId),
    enabled: !!clusterId,
    refetchInterval: 60000,
  });
}

export function useClusterMetrics(clusterId: string) {
  return useQuery({
    queryKey: ['cluster-metrics', clusterId],
    queryFn: () => monitoringApi.getMetrics(clusterId),
    enabled: !!clusterId,
    refetchInterval: 60000,
  });
}

export function useWorkRequests(clusterId: string) {
  return useQuery({
    queryKey: ['work-requests', clusterId],
    queryFn: () => monitoringApi.getWorkRequests(clusterId),
    enabled: !!clusterId,
    refetchInterval: 15000,
  });
}
