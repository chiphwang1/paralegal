from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    oci_config_file: str = "~/.oci/config"
    oci_config_profile: str = "DEFAULT"
    compartment_id: str = ""

    class Config:
        env_file = ".env"


settings = Settings()
