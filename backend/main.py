from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze")
async def analyze_conversation(
    audio: UploadFile = File(...),
    text_context: str = Form(...)
):
    try:
        # Save uploaded audio to temp file
        import tempfile
        import shutil
        import json
        import google.generativeai as genai

        # Configure Gemini
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            return {"error": "GEMINI_API_KEY not found in environment"}
        
        genai.configure(api_key=api_key)

        # Save to temp file strictly for upload
        with tempfile.NamedTemporaryFile(delete=False, suffix=f".{audio.filename.split('.')[-1]}") as tmp:
            shutil.copyfileobj(audio.file, tmp)
            tmp_path = tmp.name

        try:
            # Upload to Gemini
            print(f"Uploading file: {tmp_path}")
            uploaded_file = genai.upload_file(tmp_path, mime_type=audio.content_type)
            
            # Create Model
            model = genai.GenerativeModel("models/gemini-1.5-pro-latest")
            
            prompt = f"""
            Analyze this conversation for communication alignment.
            
            Context provided by user:
            "{text_context}"
            
            Audio provided: [See attached file]
            
            Task:
            1. Determine the speaker's core intent (what they meant).
            2. Infer the listener's interpretation (what they heard/understood).
            3. Identify misalignment points (gaps, tone mismatches, missing details).
            4. Suggest ONE clear clarification.
            5. Rate alignment 0-100.
            
            Output strictly in JSON format:
            {{
                "intent": "string",
                "interpretation": "string",
                "misalignment_points": ["string", "string"],
                "suggested_clarification": "string",
                "alignment_score": number
            }}
            """

            response = model.generate_content(
                [prompt, uploaded_file],
                generation_config={"response_mime_type": "application/json"}
            )
            
            print(f"Gemini Response: {response.text}")
            result = json.loads(response.text)
            return result

        finally:
            # Cleanup temp file
            if os.path.exists(tmp_path):
                os.unlink(tmp_path)
            # Cleanup remote file? (Optional context management)

    except Exception as e:
        print(f"Error: {e}")
        return {"error": str(e)}
