from fastapi import FastAPI, File, HTTPException, UploadFile
from pydantic import BaseModel, Field

app = FastAPI(
    title="XRVerse AI Service",
    version="0.1.0",
    description="Computer-vision and AI endpoints for XRVerse prototypes.",
)

class AnalyzeRequest(BaseModel):
    asset_name: str = Field(min_length=1, max_length=120)
    experience_type: str = Field(pattern="^(VR|AR|MIXED)$")

@app.get("/health")
def health():
    return {"status": "ok", "service": "python-ai"}

@app.post("/v1/experiences/preview")
def preview_experience(payload: AnalyzeRequest):
    # Replace this deterministic scaffold with your project/catalog logic.
    return {
        "message": "Experience metadata accepted",
        "asset_name": payload.asset_name,
        "experience_type": payload.experience_type,
        "ai_status": "not_configured",
    }

@app.post("/v1/vision/analyze")
async def analyze_image(file: UploadFile = File(...)):
    allowed = {"image/jpeg", "image/png", "image/webp"}
    if file.content_type not in allowed:
        raise HTTPException(status_code=415, detail="Upload a JPEG, PNG, or WebP image.")
    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="The uploaded image is empty.")
    if len(content) > 8 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Image must be 8 MB or smaller.")

    # Safe scaffold: no inference is performed yet. Integrate a selected
    # OpenCV/MediaPipe/PyTorch model after defining the target use case.
    return {
        "filename": file.filename,
        "bytes_received": len(content),
        "inference": "not_configured",
        "next_step": "Connect and evaluate an object-detection or pose-estimation model.",
    }
