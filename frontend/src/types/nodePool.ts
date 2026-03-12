export interface Node {
  id: string | null;
  name: string | null;
  lifecycle_state: string | null;
  availability_domain: string | null;
  private_ip: string | null;
  public_ip: string | null;
  fault_domain: string | null;
  subnet_id: string | null;
}

export interface NodePool {
  id: string;
  name: string;
  cluster_id: string;
  lifecycle_state: string;
  kubernetes_version: string | null;
  node_shape: string | null;
  node_shape_config: {
    ocpus: number | null;
    memory_in_gbs: number | null;
  } | null;
  size: number | null;
  compartment_id: string | null;
  time_created: string | null;
  time_updated: string | null;
  nodes?: Node[];
}

export interface NodePoolCreateRequest {
  name: string;
  cluster_id: string;
  compartment_id?: string;
  kubernetes_version: string;
  node_shape: string;
  node_shape_config?: {
    ocpus: number;
    memory_in_gbs: number;
  };
  size: number;
  subnet_ids: string[];
  availability_domains: string[];
  node_image_id?: string;
  ssh_public_key?: string;
}

export interface NodePoolUpdateRequest {
  name?: string;
  kubernetes_version?: string;
  size?: number;
  node_shape?: string;
  node_shape_config?: {
    ocpus: number;
    memory_in_gbs: number;
  };
}

export interface NodePoolOptions {
  kubernetes_versions: string[];
  shapes: string[];
  sources: Array<{
    source_name: string;
    source_type: string;
  }>;
}
