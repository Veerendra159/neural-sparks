from google import genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY not found in environment")

# Create client
client = genai.Client(api_key=GEMINI_API_KEY)

# List available models
models = client.list_models()
print("Available Models:")
for m in models:
    print(f"{m.name} - {m.description}")
