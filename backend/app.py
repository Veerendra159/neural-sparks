from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ Enable CORS (important for frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Health check
@app.get("/health")
def health():
    return {"status": "ok"}

# ✅ Code review endpoint
@app.post("/api/review")
async def review_code(data: dict):
    code = data.get("code", "")
    return {
        "review": "Sample review: Code looks good, but consider adding comments.",
        "issues": [],
        "score": 8
    }

# ✅ Code optimization endpoint
@app.post("/api/optimize")
async def optimize_code(data: dict):
    code = data.get("code", "")
    return {
        "optimized_code": code,
        "suggestions": ["Use list comprehensions for better performance"]
    }

# Optional root
@app.get("/")
def root():
    return {"message": "CodeRefine Backend Running 🚀"}

# ✅ Code analysis endpoint
@app.post("/api/analyze")
async def analyze_code(data: dict):
    code = data.get("code", "")
    return {
        "analysis": "Code structure is clean.",
        "complexity": "O(n)",
        "suggestions": [
            "Consider adding error handling",
            "Use meaningful variable names"
        ]
    }

# ✅ Detect programming language
@app.post("/api/detect-language")
async def detect_language(data: dict):
    code = data.get("code", "")

    # simple demo logic
    if "def " in code:
        language = "Python"
    elif "function" in code or "=>" in code:
        language = "JavaScript"
    elif "public static void main" in code:
        language = "Java"
    else:
        language = "Unknown"

    return {"language": language}
