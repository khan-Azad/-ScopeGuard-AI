from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes import pdf_processor, scope_check

app = FastAPI(title="ScopeGuard AI API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(scope_check.router, prefix="/api")
app.include_router(pdf_processor.router, prefix="/api")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
