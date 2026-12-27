from typing import Literal

from fastapi import APIRouter

from backend.schemas.history import HistoryItem
from backend.services.history_service import history_service


router = APIRouter(
    prefix="/api/history",
    tags=["History"]
)


@router.get("", response_model=list[HistoryItem])
def get_history(
    search: str | None = None,
    label: Literal["Normal", "Malicious"] | None = None
):

    return history_service.get_all(search, label)


@router.delete("")
def clear_history():

    deleted_count = history_service.clear()

    return {
        "message": "History cleared successfully",
        "deleted_count": deleted_count
    }   