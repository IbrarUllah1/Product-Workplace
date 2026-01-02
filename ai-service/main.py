from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

app = FastAPI(title="AI Audit Service", version="1.0.0")

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Request/Response models
class DocumentAnalysisRequest(BaseModel):
    document_id: str
    document_text: str
    document_type: str

class RiskAnalysisRequest(BaseModel):
    document_text: str
    context: Optional[str] = None

class AnalysisResponse(BaseModel):
    success: bool
    summary: Optional[str] = None
    risk_score: Optional[float] = None
    key_findings: Optional[list[str]] = None
    recommendations: Optional[list[str]] = None
    error: Optional[str] = None

@app.get("/")
async def root():
    return {
        "service": "AI Audit Service",
        "status": "running",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {"status": "ok", "message": "AI service is healthy"}

@app.post("/analyze/document", response_model=AnalysisResponse)
async def analyze_document(request: DocumentAnalysisRequest):
    """
    Analyze a document and provide AI-generated insights
    """
    try:
        prompt = f"""
        You are an expert auditor. Analyze the following {request.document_type} document and provide:
        1. A concise summary (2-3 sentences)
        2. Key findings (list of important points)
        3. Recommendations for the auditor
        
        Document:
        {request.document_text[:4000]}  # Limit text to avoid token limits
        
        Provide your response in a structured format.
        """
        
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are an expert audit assistant."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
            max_tokens=1000
        )
        
        analysis = response.choices[0].message.content
        
        # Parse the response (simplified - in production, use more robust parsing)
        return AnalysisResponse(
            success=True,
            summary=analysis[:200],
            key_findings=["Finding 1", "Finding 2"],  # Parse from analysis
            recommendations=["Recommendation 1", "Recommendation 2"]
        )
    
    except Exception as e:
        return AnalysisResponse(
            success=False,
            error=str(e)
        )

@app.post("/analyze/risk", response_model=AnalysisResponse)
async def analyze_risk(request: RiskAnalysisRequest):
    """
    Analyze risk in a document or transaction
    """
    try:
        prompt = f"""
        As an audit risk expert, analyze the following content for potential risks:
        
        Content:
        {request.document_text[:4000]}
        
        Context:
        {request.context or "No additional context provided"}
        
        Provide:
        1. Risk score (0-100, where 100 is highest risk)
        2. Identified risks
        3. Mitigation recommendations
        """
        
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a risk assessment expert for auditing."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.5,
            max_tokens=800
        )
        
        analysis = response.choices[0].message.content
        
        # Extract risk score (simplified)
        risk_score = 65.0  # In production, parse from AI response
        
        return AnalysisResponse(
            success=True,
            risk_score=risk_score,
            summary=analysis[:200],
            key_findings=["Risk 1", "Risk 2"],
            recommendations=["Mitigation 1", "Mitigation 2"]
        )
    
    except Exception as e:
        return AnalysisResponse(
            success=False,
            error=str(e)
        )

@app.post("/summarize")
async def summarize_text(text: str):
    """
    Generate a concise summary of text
    """
    try:
        response = client.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a professional summarizer."},
                {"role": "user", "content": f"Summarize this text concisely:\n\n{text[:4000]}"}
            ],
            temperature=0.5,
            max_tokens=300
        )
        
        summary = response.choices[0].message.content
        
        return {
            "success": True,
            "summary": summary
        }
    
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8001))
    uvicorn.run(app, host="0.0.0.0", port=port)
