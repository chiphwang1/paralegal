import apiClient from './client';
import type { Cluster, ClusterSummary, ClusterCreateRequest, ClusterUpdateRequest, ClusterOptions } from '../types/cluster';

export const clusterApi = {
  list: () =>
    apiClient.get<ClusterSummary[]>('/clusters').then((r) => r.data),

  get: (id: string) =>
    apiClient.get<Cluster>(`/clusters/${id}`).then((r) => r.data),

  create: (data: ClusterCreateRequest) =>
    apiClient.post<{ work_request_id: string }>('/clusters', data).then((r) => r.data),

  update: (id: string, data: ClusterUpdateRequest) =>
    apiClient.put<{ work_request_id: string }>(`/clusters/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete<{ work_request_id: string }>(`/clusters/${id}`).then((r) => r.data),

  getKubeconfig: (id: string) =>
    apiClient.get<string>(`/clusters/${id}/kubeconfig`, { responseType: 'text' }).then((r) => r.data),

  getOptions: () =>
    apiClient.get<ClusterOptions>('/clusters/options').then((r) => r.data),
};
