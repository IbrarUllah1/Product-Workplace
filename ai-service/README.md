# AI Service

Python-based FastAPI service for AI-powered document analysis and risk detection.

## Features

- Document analysis with OpenAI
- Risk scoring and detection
- Text summarization
- Integration with backend API

## Setup

1. Create a virtual environment:
```bash
python -m venv venv
```

2. Activate virtual environment:
```bash
# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

5. Add your OpenAI API key to `.env`

## Running

Development mode:
```bash
python -m uvicorn main:app --reload --port 8001
```

Or from root directory:
```bash
npm run dev:ai
```

## API Endpoints

- `GET /` - Service info
- `GET /health` - Health check
- `POST /analyze/document` - Analyze a document
- `POST /analyze/risk` - Perform risk analysis
- `POST /summarize` - Summarize text

## Testing

Access the interactive API docs at:
http://localhost:8001/docs
