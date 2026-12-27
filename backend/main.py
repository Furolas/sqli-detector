from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.database.connection import initialize_database
from backend.services.model_service import model_service

from backend.routes.analysis import router as analysis_router
from backend.routes.history import router as history_router
from backend.routes.metrics import router as metrics_router


@asynccontextmanager
async def lifespan(app: FastAPI):

    initialize_database()

    yield


app = FastAPI(
    title="SQL Injection Detection API",
    description="Machine Learning Based SQL Injection Detection",
    version="1.0.0",
    lifespan=lifespan
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST", "DELETE"],
    allow_headers=["Content-Type"]
)


app.include_router(analysis_router)
app.include_router(history_router)
app.include_router(metrics_router)


@app.get("/api/health")
def health_check():

    return {
        "status": "running",
        "model_loaded": model_service.model is not None
    }