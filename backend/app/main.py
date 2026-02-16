from fastapi import FastAPI
from app.api.routes import router

app = FastAPI(title="CodeRefine Backend")

app.include_router(router)
