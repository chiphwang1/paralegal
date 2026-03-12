import oci
from config import settings

_oci_config = oci.config.from_file(
    file_location=settings.oci_config_file,
    profile_name=settings.oci_config_profile,
)

container_engine_client = oci.container_engine.ContainerEngineClient(_oci_config)
monitoring_client = oci.monitoring.MonitoringClient(_oci_config)
