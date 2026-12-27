from fastapi import APIRouter

from backend.schemas.analysis import (
    AnalysisRequest,
    AnalysisResponse,
    PreviewResponse
)

from backend.services.analysis_service import analysis_service

from backend.services.history_service import history_service

router = APIRouter(
    prefix="/api",
    tags=["Analysis"]
)


@router.post(
    "/analyze",
    response_model=AnalysisResponse
)
def analyze_query(request: AnalysisRequest):

    result = analysis_service.analyze(request.query)

    history_service.save(result)

    return result


@router.post(
    "/preview",
    response_model=PreviewResponse
)
def preview_query(request: AnalysisRequest):

    return analysis_service.preview(request.query)