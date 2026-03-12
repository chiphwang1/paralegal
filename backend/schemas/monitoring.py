from pydantic import BaseModel
from typing import Optional, List


class NodePoolHealth(BaseModel):
    id: str
    name: str
    lifecycle_state: str
    size: Optional[int] = None
    total_nodes: int = 0
    active_nodes: int = 0


class HealthSummary(BaseModel):
    cluster_id: str
    cluster_name: str
    cluster_state: str
    kubernetes_version: Optional[str] = None
    total_node_pools: int = 0
    active_node_pools: int = 0
    total_nodes: int = 0
    active_nodes: int = 0
    node_pools: List[NodePoolHealth] = []


class MetricsDataPoint(BaseModel):
    timestamp: str
    value: float


class MetricsResponse(BaseModel):
    metric_name: str
    data_points: List[MetricsDataPoint] = []


class WorkRequestResponse(BaseModel):
    id: str
    operation_type: Optional[str] = None
    status: Optional[str] = None
    time_accepted: Optional[str] = None
    time_started: Optional[str] = None
    time_finished: Optional[str] = None
    percent_complete: Optional[float] = None
