export interface NodePoolHealth {
  id: string;
  name: string;
  lifecycle_state: string;
  size: number | null;
  total_nodes: number;
  active_nodes: number;
}

export interface HealthSummary {
  cluster_id: string;
  cluster_name: string;
  cluster_state: string;
  kubernetes_version: string | null;
  total_node_pools: number;
  active_node_pools: number;
  total_nodes: number;
  active_nodes: number;
  node_pools: NodePoolHealth[];
}

export interface MetricsDataPoint {
  timestamp: string;
  value: number;
}

export interface MetricsData {
  metric_name: string;
  data_points: MetricsDataPoint[];
}

export interface WorkRequest {
  id: string;
  operation_type: string | null;
  status: string | null;
  time_accepted: string | null;
  time_started: string | null;
  time_finished: string | null;
  percent_complete: number | null;
}
