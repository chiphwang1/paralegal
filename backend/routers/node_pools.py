from fastapi import APIRouter, Query
from typing import Optional

from schemas.node_pool import NodePoolCreateRequest, NodePoolUpdateRequest
from services import node_pool_service

router = APIRouter()


@router.get("/options")
def get_options():
    return node_pool_service.get_node_pool_options()


@router.get("")
def list_node_pools(cluster_id: Optional[str] = Query(None)):
    return node_pool_service.list_node_pools(cluster_id)


@router.get("/{node_pool_id}")
def get_node_pool(node_pool_id: str):
    return node_pool_service.get_node_pool(node_pool_id)


@router.post("")
def create_node_pool(req: NodePoolCreateRequest):
    return node_pool_service.create_node_pool(req)


@router.put("/{node_pool_id}")
def update_node_pool(node_pool_id: str, req: NodePoolUpdateRequest):
    return node_pool_service.update_node_pool(node_pool_id, req)


@router.delete("/{node_pool_id}")
def delete_node_pool(node_pool_id: str):
    return node_pool_service.delete_node_pool(node_pool_id)
