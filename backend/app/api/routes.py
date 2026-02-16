from fastapi import APIRouter, Header, HTTPException
from app.services.ai_service import analyze_code
from app.config import FRONTEND_API_KEY

router = APIRouter()

@router.post("/analyze")
async def analyze(data: dict, x_api_key: str = Header(None)):
    # ✅ API key validation
    if x_api_key != FRONTEND_API_KEY:
        raise HTTPException(status_code=403, detail="Invalid API Key")

    code = data.get("code")
    if not code:
        raise HTTPException(status_code=400, detail="Code is required")

    # Call AI service
    result = analyze_code(code)
    return {"analysis": result}
