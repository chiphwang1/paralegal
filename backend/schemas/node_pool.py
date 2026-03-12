from pydantic import BaseModel
from typing import Optional, List


class NodeShapeConfig(BaseModel):
    ocpus: Optional[float] = None
    memory_in_gbs: Optional[float] = None


class NodePoolCreateRequest(BaseModel):
    name: str
    cluster_id: str
    compartment_id: Optional[str] = None
    kubernetes_version: str
    node_shape: str
    node_shape_config: Optional[NodeShapeConfig] = None
    size: int
    subnet_ids: List[str]
    availability_domains: List[str]
    node_image_id: Optional[str] = None
    node_source_type: Optional[str] = "IMAGE"
    ssh_public_key: Optional[str] = None


class NodePoolUpdateRequest(BaseModel):
    name: Optional[str] = None
    kubernetes_version: Optional[str] = None
    size: Optional[int] = None
    node_shape: Optional[str] = None
    node_shape_config: Optional[NodeShapeConfig] = None


class NodeResponse(BaseModel):
    id: Optional[str] = None
    name: Optional[str] = None
    lifecycle_state: Optional[str] = None
    availability_domain: Optional[str] = None
    private_ip: Optional[str] = None
    public_ip: Optional[str] = None
    fault_domain: Optional[str] = None
    subnet_id: Optional[str] = None


class NodePoolResponse(BaseModel):
    id: str
    name: str
    cluster_id: str
    lifecycle_state: str
    kubernetes_version: Optional[str] = None
    node_shape: Optional[str] = None
    node_shape_config: Optional[dict] = None
    size: Optional[int] = None
    compartment_id: Optional[str] = None
    time_created: Optional[str] = None
    time_updated: Optional[str] = None
    nodes: Optional[List[NodeResponse]] = None
