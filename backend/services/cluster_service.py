from fastapi import HTTPException
from oci.exceptions import ServiceError
from oci.container_engine.models import (
    CreateClusterDetails,
    UpdateClusterDetails,
    ClusterCreateOptions,
    CreateClusterKubeconfigContentDetails,
    ClusterEndpointConfig,
)

from services.oci_client import container_engine_client
from config import settings
from schemas.cluster import ClusterCreateRequest, ClusterUpdateRequest


def _serialize_cluster_summary(c) -> dict:
    return {
        "id": c.id,
        "name": c.name,
        "lifecycle_state": c.lifecycle_state,
        "kubernetes_version": c.kubernetes_version,
        "vcn_id": c.vcn_id,
        "time_created": c.time_created.isoformat() if c.time_created else None,
        "time_updated": c.time_updated.isoformat() if c.time_updated else None,
    }


def _serialize_cluster(c) -> dict:
    endpoints = None
    if c.endpoints:
        endpoints = {
            "kubernetes": c.endpoints.kubernetes,
            "public_endpoint": c.endpoints.public_endpoint,
            "private_endpoint": c.endpoints.private_endpoint,
        }

    endpoint_config = None
    if c.endpoint_config:
        endpoint_config = {
            "subnet_id": c.endpoint_config.subnet_id,
            "is_public_ip_enabled": c.endpoint_config.is_public_ip_enabled,
        }

    return {
        "id": c.id,
        "name": c.name,
        "lifecycle_state": c.lifecycle_state,
        "kubernetes_version": c.kubernetes_version,
        "vcn_id": c.vcn_id,
        "compartment_id": c.compartment_id,
        "time_created": c.time_created.isoformat() if c.time_created else None,
        "time_updated": c.time_updated.isoformat() if c.time_updated else None,
        "endpoints": endpoints,
        "available_kubernetes_upgrades": c.available_kubernetes_upgrades,
        "endpoint_config": endpoint_config,
    }


def list_clusters() -> list[dict]:
    try:
        response = container_engine_client.list_clusters(
            compartment_id=settings.compartment_id
        )
        return [_serialize_cluster_summary(c) for c in response.data]
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def get_cluster(cluster_id: str) -> dict:
    try:
        response = container_engine_client.get_cluster(cluster_id)
        return _serialize_cluster(response.data)
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def create_cluster(req: ClusterCreateRequest) -> dict:
    compartment_id = req.compartment_id or settings.compartment_id

    endpoint_config = None
    if req.endpoint_subnet_id:
        endpoint_config = ClusterEndpointConfig(
            subnet_id=req.endpoint_subnet_id,
            is_public_ip_enabled=req.is_public_ip_enabled,
        )

    options = None
    if req.service_lb_subnet_ids:
        options = ClusterCreateOptions(
            service_lb_subnet_ids=req.service_lb_subnet_ids
        )

    details = CreateClusterDetails(
        name=req.name,
        compartment_id=compartment_id,
        vcn_id=req.vcn_id,
        kubernetes_version=req.kubernetes_version,
        endpoint_config=endpoint_config,
        options=options,
    )

    try:
        response = container_engine_client.create_cluster(details)
        return {"work_request_id": response.headers.get("opc-work-request-id")}
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def update_cluster(cluster_id: str, req: ClusterUpdateRequest) -> dict:
    details = UpdateClusterDetails(
        name=req.name,
        kubernetes_version=req.kubernetes_version,
    )

    try:
        response = container_engine_client.update_cluster(cluster_id, details)
        return {"work_request_id": response.headers.get("opc-work-request-id")}
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def delete_cluster(cluster_id: str) -> dict:
    try:
        response = container_engine_client.delete_cluster(cluster_id)
        return {"work_request_id": response.headers.get("opc-work-request-id")}
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def get_kubeconfig(cluster_id: str) -> str:
    details = CreateClusterKubeconfigContentDetails(
        token_version="2.0.0",
    )

    try:
        response = container_engine_client.create_kubeconfig(cluster_id, details)
        return response.data.text
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def get_cluster_options() -> dict:
    try:
        response = container_engine_client.get_cluster_options("all")
        return {
            "kubernetes_versions": response.data.kubernetes_versions,
        }
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)
