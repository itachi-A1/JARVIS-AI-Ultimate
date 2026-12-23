import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()
app = FastAPI(title="JARVIS AI Ultimate API", version="0.1.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=12000)

class ChatResponse(BaseModel):
    reply: str
    mode: str

@app.get("/health")
def health():
    return {"status": "online", "service": "jarvis-api"}

@app.post("/api/chat", response_model=ChatResponse)
async def chat(body: ChatRequest):
    key = os.getenv("OPENAI_COMPAT_API_KEY", "")
    base = os.getenv("OPENAI_COMPAT_BASE_URL", "https://api.openai.com/v1")
    model = os.getenv("OPENAI_COMPAT_MODEL", "gpt-4o-mini")
    if not key or key == "replace_me":
        return ChatResponse(reply=f"Backend is running. Configure an AI provider key to answer your request: {body.message}", mode="setup")
    from openai import AsyncOpenAI
    client = AsyncOpenAI(api_key=key, base_url=base)
    result = await client.chat.completions.create(
        model=model,
        messages=[
            {"role":"system","content":"You are JARVIS, a helpful personal assistant. Do not claim to have performed actions unless tools actually did them. Ask permission before sensitive actions."},
            {"role":"user","content":body.message}
        ],
    )
    return ChatResponse(reply=result.choices[0].message.content or "", mode="provider")
