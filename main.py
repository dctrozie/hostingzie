import os
import secrets
from fastapi import FastAPI, Header, HTTPException

app = FastAPI(title="BOTNEX Worker Agent", version="0.1.0")
API_KEY = os.environ.get("WORKER_API_KEY", "")

def authorize(value: str | None):
    if not API_KEY:
        raise HTTPException(status_code=503, detail="Worker API key is not configured")
    if not value or not secrets.compare_digest(value, API_KEY):
        raise HTTPException(status_code=401, detail="Unauthorized")

@app.get("/health")
def health():
    return {"ok": True, "service": "botnex-worker", "execution_enabled": False}

@app.get("/v1/status")
def status(x_worker_key: str | None = Header(default=None)):
    authorize(x_worker_key)
    return {
        "status": "online",
        "agent_version": "0.1.0",
        "execution_enabled": False,
        "message": "Worker connected. Secure isolated bot runner is not enabled in this starter."
    }

@app.get("/")
def root():
    return {"service": "BOTNEX HOST worker", "docs": "/docs"}
