from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import clusters, node_pools, monitoring

app = FastAPI(title="OKE Console API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(clusters.router, prefix="/api/clusters", tags=["clusters"])
app.include_router(node_pools.router, prefix="/api/node-pools", tags=["node-pools"])
app.include_router(monitoring.router, prefix="/api/monitoring", tags=["monitoring"])


@app.get("/api/health")
def health_check():
    return {"status": "ok"}
