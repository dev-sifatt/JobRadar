import requests
from duckduckgo_search import DDGS
import json

print("1. Testing DDGS search...")
try:
    with DDGS() as ddgs:
        results = list(ddgs.text("React Next.js developer jobs remote", max_results=3))
        print(f"Found {len(results)} results from DDGS.")
        for r in results:
            print(f" - {r.get('title')}: {r.get('href')}")
except Exception as e:
    print(f"DDGS Error: {e}")

print("\n2. Testing Ollama with llama3.1:8b...")
try:
    res = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3.1:8b",
            "prompt": "Respond with a JSON object: {\"status\": \"ok\", \"model\": \"llama3.1:8b\"}",
            "stream": False,
            "format": "json"
        },
        timeout=30
    )
    print("Ollama response status:", res.status_code)
    print("Ollama response body:", res.json().get("response"))
except Exception as e:
    print(f"Ollama Error: {e}")
