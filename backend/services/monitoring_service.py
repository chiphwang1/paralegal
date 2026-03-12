from datetime import datetime, timedelta, timezone

from fastapi import HTTPException
from oci.exceptions import ServiceError
from oci.monitoring.models import SummarizeMetricsDataDetails

from services.oci_client import container_engine_client, monitoring_client
from config import settings


def get_cluster_health(cluster_id: str) -> dict:
    try:
        cluster_resp = container_engine_client.get_cluster(cluster_id)
        cluster = cluster_resp.data

        np_resp = container_engine_client.list_node_pools(
            compartment_id=settings.compartment_id,
            cluster_id=cluster_id,
        )

        node_pools_health = []
        total_nodes = 0
        active_nodes = 0
        active_node_pools = 0

        for np in np_resp.data:
            np_detail = container_engine_client.get_node_pool(np.id).data
            np_total = len(np_detail.nodes) if np_detail.nodes else 0
            np_active = sum(
                1 for n in (np_detail.nodes or []) if n.lifecycle_state == "ACTIVE"
            )

            size = None
            if np_detail.node_config_details:
                size = np_detail.node_config_details.size

            total_nodes += np_total
            active_nodes += np_active
            if np.lifecycle_state == "ACTIVE":
                active_node_pools += 1

            node_pools_health.append({
                "id": np.id,
                "name": np.name,
                "lifecycle_state": np.lifecycle_state,
                "size": size,
                "total_nodes": np_total,
                "active_nodes": np_active,
            })

        return {
            "cluster_id": cluster.id,
            "cluster_name": cluster.name,
            "cluster_state": cluster.lifecycle_state,
            "kubernetes_version": cluster.kubernetes_version,
            "total_node_pools": len(np_resp.data),
            "active_node_pools": active_node_pools,
            "total_nodes": total_nodes,
            "active_nodes": active_nodes,
            "node_pools": node_pools_health,
        }
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def get_cluster_metrics(cluster_id: str) -> list[dict]:
    try:
        end_time = datetime.now(timezone.utc)
        start_time = end_time - timedelta(hours=1)

        metrics = []
        metric_names = [
            "UnschedulablePods",
            "APIServerRequestCount",
        ]

        for metric_name in metric_names:
            query = f'{metric_name}[1m]{{resourceId = "{cluster_id}"}}.rate()'

            details = SummarizeMetricsDataDetails(
                namespace="oci_oke",
                query=query,
                start_time=start_time.isoformat(),
                end_time=end_time.isoformat(),
            )

            response = monitoring_client.summarize_metrics_data(
                compartment_id=settings.compartment_id,
                summarize_metrics_data_details=details,
            )

            data_points = []
            for item in response.data:
                for dp in (item.aggregated_datapoints or []):
                    data_points.append({
                        "timestamp": dp.timestamp.isoformat() if dp.timestamp else None,
                        "value": dp.value,
                    })

            metrics.append({
                "metric_name": metric_name,
                "data_points": data_points,
            })

        return metrics
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)


def list_work_requests(cluster_id: str) -> list[dict]:
    try:
        response = container_engine_client.list_work_requests(
            compartment_id=settings.compartment_id,
            cluster_id=cluster_id,
        )

        return [
            {
                "id": wr.id,
                "operation_type": wr.operation_type,
                "status": wr.status,
                "time_accepted": wr.time_accepted.isoformat() if wr.time_accepted else None,
                "time_started": wr.time_started.isoformat() if wr.time_started else None,
                "time_finished": wr.time_finished.isoformat() if wr.time_finished else None,
                "percent_complete": wr.percent_complete,
            }
            for wr in response.data
        ]
    except ServiceError as e:
        raise HTTPException(status_code=e.status, detail=e.message)
