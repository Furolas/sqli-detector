from backend.schemas.analysis import AnalysisResponse


class HistoryItem(AnalysisResponse):

    id: int
    created_at: str