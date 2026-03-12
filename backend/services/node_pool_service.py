from fastapi import HTTPException
from oci.exceptions import ServiceError
from oci.container_engine.models import (
    CreateNodePoolDetails,
    UpdateNodePoolDetails,
    CreateNodeShapeConfigDetails,
    CreateNodePoolNodeConfigDetails,
    NodePoolPlacementConfigDetails,
    NodeSourceViaImageDetails,
    UpdateNodeShapeConfigDetails,
    UpdateNodePoolNodeConfigDetails,
)

from services.oci_client import container_engine_client
from config import settings
from schemas.node_pool import NodePoolCreateRequest, NodePoolUpdateRequest


def _serialize_node(n) -> dict:
    return {
        "id": n.id,
        "name": n.name,
        "lifecycle_state": n.lifecycle_state,
        "availability_domain": n.availability_domain,
        "private_ip": n.private_ip,
        "public_ip": n.public_ip,
        "fault_domain": n.fault_domain,
        "subnet_id": n.subnet_id,
    }


def _serialize_node_pool(np, include_nodes: bool = False) -> dict:
    shape_config = None
    if np.node_shape_config:
        shape_config = {
            "ocpus": np.node_shape_config.ocpus,
            "memory_in_gbs": np.node_shape_config.memory_in_gbs,
        }

    size = None
    if np.node_config_details:
        size = np.node_config_details.size

    result = {
        "id": np.id,
        "name": np.name,
        "cluster_id": np.cluster_id,
        "lifecycle_state": np.lifecycle_state,
        "kubernetes_version": np.kubernetes_version,
        "node_shape": np.node_shape,
        "node_shape_config": shape_config,
        "size": size,
        "compartment_id": np.compartment_id,
        "time_created": np.time_created.isoformat() if np.time_created else None,
        "time_updated": np.time_updated.isoformat() if np.time_updated else None,
    }

    if include_nodes and np.nodes:
        result["nodes"] = [_serialize_node(n) for n in np.nodes]

    return result


def list_node_pools(cluster_id: str = None) -> list[dict]:
    try:
        kwargs = {"compartment_id": settings.compartment_id}
        if cluster_id:
            kwargs["cluster_id"] = cluster_id
        response = container_engine_client.list_node_pools(**kwargs)
        return [_serialize_node_pool(np) for np in response.data]
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def get_node_pool(node_pool_id: str) -> dict:
    try:
        response = container_engine_client.get_node_pool(node_pool_id)
        return _serialize_node_pool(response.data, include_nodes=True)
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def create_node_pool(req: NodePoolCreateRequest) -> dict:
    compartment_id = req.compartment_id or settings.compartment_id

    shape_config = None
    if req.node_shape_config:
        shape_config = CreateNodeShapeConfigDetails(
            ocpus=req.node_shape_config.ocpus,
            memory_in_gbs=req.node_shape_config.memory_in_gbs,
        )

    placement_configs = []
    for i, ad in enumerate(req.availability_domains):
        subnet_id = req.subnet_ids[i] if i < len(req.subnet_ids) else req.subnet_ids[0]
        placement_configs.append(
            NodePoolPlacementConfigDetails(
                availability_domain=ad,
                subnet_id=subnet_id,
            )
        )

    node_config = CreateNodePoolNodeConfigDetails(
        size=req.size,
        placement_configs=placement_configs,
    )

    node_source = None
    if req.node_image_id:
        node_source = NodeSourceViaImageDetails(
            image_id=req.node_image_id,
        )

    details = CreateNodePoolDetails(
        name=req.name,
        cluster_id=req.cluster_id,
        compartment_id=compartment_id,
        kubernetes_version=req.kubernetes_version,
        node_shape=req.node_shape,
        node_shape_config=shape_config,
        node_config_details=node_config,
        node_source_details=node_source,
        ssh_public_key=req.ssh_public_key,
    )

    try:
        response = container_engine_client.create_node_pool(details)
        return {"work_request_id": response.headers.get("opc-work-request-id")}
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def update_node_pool(node_pool_id: str, req: NodePoolUpdateRequest) -> dict:
    shape_config = None
    if req.node_shape_config:
        shape_config = UpdateNodeShapeConfigDetails(
            ocpus=req.node_shape_config.ocpus,
            memory_in_gbs=req.node_shape_config.memory_in_gbs,
        )

    node_config = None
    if req.size is not None:
        node_config = UpdateNodePoolNodeConfigDetails(size=req.size)

    details = UpdateNodePoolDetails(
        name=req.name,
        kubernetes_version=req.kubernetes_version,
        node_shape=req.node_shape,
        node_shape_config=shape_config,
        node_config_details=node_config,
    )

    try:
        response = container_engine_client.update_node_pool(node_pool_id, details)
        return {"work_request_id": response.headers.get("opc-work-request-id")}
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def delete_node_pool(node_pool_id: str) -> dict:
    try:
        response = container_engine_client.delete_node_pool(node_pool_id)
        return {"work_request_id": response.headers.get("opc-work-request-id")}
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def get_node_pool_options() -> dict:
    try:
        response = container_engine_client.get_node_pool_options("all")
        return {
            "kubernetes_versions": response.data.kubernetes_versions,
            "shapes": response.data.shapes,
            "sources": [
                {"source_name": s.source_name, "source_type": s.source_type}
                for s in (response.data.sources or [])
            ],
        }
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)
