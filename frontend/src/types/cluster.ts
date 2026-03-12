export interface ClusterSummary {
  id: string;
  name: string;
  lifecycle_state: string;
  kubernetes_version: string | null;
  vcn_id: string | null;
  time_created: string | null;
  time_updated: string | null;
}

export interface Cluster extends ClusterSummary {
  compartment_id: string | null;
  endpoints: {
    kubernetes: string | null;
    public_endpoint: string | null;
    private_endpoint: string | null;
  } | null;
  available_kubernetes_upgrades: string[] | null;
  endpoint_config: {
    subnet_id: string | null;
    is_public_ip_enabled: boolean;
  } | null;
}

export interface ClusterCreateRequest {
  name: string;
  vcn_id: string;
  kubernetes_version: string;
  compartment_id?: string;
  service_lb_subnet_ids?: string[];
  endpoint_subnet_id?: string;
  is_public_ip_enabled?: boolean;
}

export interface ClusterUpdateRequest {
  name?: string;
  kubernetes_version?: string;
}

export interface ClusterOptions {
  kubernetes_versions: string[];
}
