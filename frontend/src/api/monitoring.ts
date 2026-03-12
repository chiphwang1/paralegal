import apiClient from './client';
import type { HealthSummary, MetricsData, WorkRequest } from '../types/monitoring';

export const monitoringApi = {
  getHealth: (clusterId: string) =>
    apiClient.get<HealthSummary>(`/monitoring/clusters/${clusterId}/health`).then((r) => r.data),

  getMetrics: (clusterId: string) =>
    apiClient.get<MetricsData[]>(`/monitoring/clusters/${clusterId}/metrics`).then((r) => r.data),

  getWorkRequests: (clusterId: string) =>
    apiClient.get<WorkRequest[]>(`/monitoring/clusters/${clusterId}/work-requests`).then((r) => r.data),
};
