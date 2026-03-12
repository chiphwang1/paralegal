from fastapi import APIRouter

from services import monitoring_service

router = APIRouter()


@router.get("/clusters/{cluster_id}/health")
def get_cluster_health(cluster_id: str):
    return monitoring_service.get_cluster_health(cluster_id)


@router.get("/clusters/{cluster_id}/metrics")
def get_cluster_metrics(cluster_id: str):
    return monitoring_service.get_cluster_metrics(cluster_id)


@router.get("/clusters/{cluster_id}/work-requests")
def list_work_requests(cluster_id: str):
    return monitoring_service.list_work_requests(cluster_id)
