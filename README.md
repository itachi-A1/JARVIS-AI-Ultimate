# JARVIS AI Ultimate

A modular, mobile-first multimodal AI assistant starter: futuristic Three.js interface, Capacitor Android wrapper, FastAPI backend, configurable AI provider, and GitHub Actions Android build.

## Current starter features
- Responsive holographic dashboard with animated 3D core (Three.js)
- Chat UI wired to a backend endpoint
- Browser speech recognition where supported
- Local image/video preview
- Animated demo graph
- FastAPI `/api/chat` endpoint with optional OpenAI-compatible model integration
- Capacitor Android project generation and CI APK artifact workflow

> This is a foundation, not a finished autonomous agent. Real image/video understanding, generation, long-running agents, phone-control permissions, and persistent memory need separate integrations and safety controls.

## Quick start

### 1. Frontend
```bash
npm install
npm run dev
```

### 2. Backend
```bash
cd backend
python -m venv .venv
# Linux/Termux:
source .venv/bin/activate
# Windows:
# .venv\\Scripts\\activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --host 0.0.0.0 --port 8000
```
Set `OPENAI_COMPAT_BASE_URL`, `OPENAI_COMPAT_API_KEY`, and `OPENAI_COMPAT_MODEL` in `backend/.env` for a compatible provider. Keep secrets on the backend; never embed API keys in Android/web assets.

### 3. Android
```bash
npm run build
npx cap add android
npx cap sync android
npx cap open android
```
Use Android Studio to build/debug locally, or push to GitHub and download the CI APK artifact.

## GitHub Actions
Push this repository to GitHub. The workflow builds the web assets, syncs Capacitor Android, assembles a debug APK, and uploads it as an artifact.

## Roadmap
1. Connect chat model + streaming responses
2. Secure persistent memory (SQLite/Postgres)
3. Agent task runner with approval gates
4. Realtime voice (WebRTC / provider SDK)
5. Image understanding/generation provider adapters
6. Video upload, frame extraction, and model analysis
7. Charts from real data and 3D graph visualization
8. Android-specific controls through explicit permissioned native plugins
9. Cloud deployment, authentication, rate limits, monitoring
