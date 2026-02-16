# app/config.py
import os
from dotenv import load_dotenv

load_dotenv()

FRONTEND_API_KEY = os.getenv("FRONTEND_API_KEY")
HF_API_KEY = os.getenv("HUGGINGFACE_API_KEY")

if not HF_API_KEY:
    raise ValueError("HuggingFace API key not found in .env")
if not FRONTEND_API_KEY:
    raise ValueError("Frontend API key not found in .env")
