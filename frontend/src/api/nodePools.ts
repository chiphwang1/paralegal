import apiClient from './client';
import type { NodePool, NodePoolCreateRequest, NodePoolUpdateRequest, NodePoolOptions } from '../types/nodePool';

export const nodePoolApi = {
  list: (clusterId?: string) => {
    const params = clusterId ? { cluster_id: clusterId } : {};
    return apiClient.get<NodePool[]>('/node-pools', { params }).then((r) => r.data);
  },

  get: (id: string) =>
    apiClient.get<NodePool>(`/node-pools/${id}`).then((r) => r.data),

  create: (data: NodePoolCreateRequest) =>
    apiClient.post<{ work_request_id: string }>('/node-pools', data).then((r) => r.data),

  update: (id: string, data: NodePoolUpdateRequest) =>
    apiClient.put<{ work_request_id: string }>(`/node-pools/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete<{ work_request_id: string }>(`/node-pools/${id}`).then((r) => r.data),

  getOptions: () =>
    apiClient.get<NodePoolOptions>('/node-pools/options').then((r) => r.data),
};
