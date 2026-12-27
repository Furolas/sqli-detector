from pydantic import BaseModel, Field, field_validator


class AnalysisRequest(BaseModel):
    query: str = Field(min_length=1, max_length=10000)

    @field_validator("query")
    @classmethod
    def validate_query(cls, value: str):
        if not value.strip():
            raise ValueError("Query cannot be empty")

        return value


class PreviewResponse(BaseModel):
    prediction: int
    label: str
    is_attack: bool
    confidence: float
    attack_probability: float
    risk_level: str


class AnalysisResponse(PreviewResponse):
    query: str
    suspicious_elements: list[str]