import json

from pathlib import Path
from fastapi import APIRouter, HTTPException


METRICS_PATH = (
    Path(__file__).resolve().parents[2]
    / "models"
    / "metrics.json"
)


router = APIRouter(
    prefix="/api/models",
    tags=["Models"]
)


@router.get("/metrics")
def get_metrics():

    if not METRICS_PATH.exists():
        raise HTTPException(
            status_code=404,
            detail="Model metrics not found"
        )

    with open(METRICS_PATH, "r", encoding="utf-8") as file:
        return json.load(file)