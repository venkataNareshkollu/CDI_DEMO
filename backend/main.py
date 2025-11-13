from pathlib import Path
from dotenv import load_dotenv

# Load the backend/.env file explicitly before importing anything that may
# read environment variables. This makes loading deterministic regardless of
# the working directory used to start the process.
PROJECT_ROOT = Path(__file__).resolve().parent
DOTENV_PATH = PROJECT_ROOT / ".env"
if DOTENV_PATH.exists():
  load_dotenv(dotenv_path=str(DOTENV_PATH))
else:
  # Fallback to default behavior (search upward from CWD). Keep a helpful
  # message in case the file isn't found.
  load_dotenv()

from fastapi import FastAPI
# Import routers after .env is loaded so they can read env vars at import time
# without seeing None values. Uncomment and adjust the import if you use routers.
from app.routes.kpi_routes import router as kpi_routes
import os

app = FastAPI()

# If you have route modules, include them here (after load_dotenv above).
app.include_router(kpi_routes)

# Enable CORS for local frontend (Vite). Adjust origins for production.
from fastapi.middleware.cors import CORSMiddleware
app.add_middleware(
  CORSMiddleware,
  allow_origins=["http://localhost:5174", "http://127.0.0.1:5174"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)


@app.get("/")
def root():
  user_name = os.getenv("SNOWFLAKE_ACCOUNT")
  return {
    "message": "Backend running",
    "User": user_name,
    "_dotenv_path": str(DOTENV_PATH) if DOTENV_PATH.exists() else "(not found)"
  }



