from fastapi import APIRouter
from fastapi.responses import PlainTextResponse

from schemas.cluster import ClusterCreateRequest, ClusterUpdateRequest
from services import cluster_service

router = APIRouter()


@router.get("/options")
def get_options():
    return cluster_service.get_cluster_options()


@router.get("")
def list_clusters():
    return cluster_service.list_clusters()


@router.get("/{cluster_id}")
def get_cluster(cluster_id: str):
    return cluster_service.get_cluster(cluster_id)


@router.post("")
def create_cluster(req: ClusterCreateRequest):
    return cluster_service.create_cluster(req)


@router.put("/{cluster_id}")
def update_cluster(cluster_id: str, req: ClusterUpdateRequest):
    return cluster_service.update_cluster(cluster_id, req)


@router.delete("/{cluster_id}")
def delete_cluster(cluster_id: str):
    return cluster_service.delete_cluster(cluster_id)


@router.get("/{cluster_id}/kubeconfig")
def get_kubeconfig(cluster_id: str):
    content = cluster_service.get_kubeconfig(cluster_id)
    return PlainTextResponse(content=content, media_type="application/x-yaml")
