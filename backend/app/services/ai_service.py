import os
import requests
from app.config import HF_API_KEY

# ✅ HuggingFace Router endpoint for StarCoder
HF_API_URL = "https://router.huggingface.co/models/bigcode/starcoder"

def analyze_with_huggingface(code: str):
    headers = {
        "Authorization": f"Bearer {HF_API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {"inputs": code}

    response = requests.post(HF_API_URL, headers=headers, json=payload)

    if response.status_code == 503:
        return {"error": "Model is loading, please try again in a few seconds"}

    if response.status_code != 200:
        return {"error": response.text}

    return response.json()


def analyze_code(code: str, provider="huggingface"):
    if provider == "huggingface":
        return analyze_with_huggingface(code)
    return {"error": "Only HuggingFace provider is supported now"}
