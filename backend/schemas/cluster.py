from pydantic import BaseModel
from typing import Optional, List


class ClusterCreateRequest(BaseModel):
    name: str
    vcn_id: str
    kubernetes_version: str
    compartment_id: Optional[str] = None
    service_lb_subnet_ids: Optional[List[str]] = None
    endpoint_subnet_id: Optional[str] = None
    is_public_ip_enabled: Optional[bool] = False


class ClusterUpdateRequest(BaseModel):
    name: Optional[str] = None
    kubernetes_version: Optional[str] = None


class ClusterResponse(BaseModel):
    id: str
    name: str
    lifecycle_state: str
    kubernetes_version: Optional[str] = None
    vcn_id: Optional[str] = None
    compartment_id: Optional[str] = None
    time_created: Optional[str] = None
    time_updated: Optional[str] = None
    endpoints: Optional[dict] = None
    available_kubernetes_upgrades: Optional[List[str]] = None
    endpoint_config: Optional[dict] = None


class ClusterSummaryResponse(BaseModel):
    id: str
    name: str
    lifecycle_state: str
    kubernetes_version: Optional[str] = None
    vcn_id: Optional[str] = None
    time_created: Optional[str] = None
    time_updated: Optional[str] = None
