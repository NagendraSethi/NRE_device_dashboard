from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .api import router as device_router
from .config import settings
from .logging_config import setup_logging

# Initialize logging
setup_logging()

app = FastAPI(
    title=settings.APP_NAME,
    description="Mock API for Network Device Dashboard",
    version="1.0.0",
)

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(device_router)

@app.get("/health")
def health_check():
    """Simple endpoint to check service health."""
    return {"status": "ok"}