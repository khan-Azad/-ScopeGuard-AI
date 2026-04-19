import io
from typing import Annotated

import pdfplumber
import PyPDF2
from fastapi import APIRouter, File, HTTPException, UploadFile

router = APIRouter(tags=["pdf"])


@router.post("/extract-pdf-text")
async def extract_pdf_text(file: Annotated[UploadFile, File()]) -> dict[str, str]:
    if file.content_type not in {"application/pdf", "application/octet-stream"}:
        raise HTTPException(status_code=400, detail="Only PDF uploads are supported.")

    raw = await file.read()
    if not raw:
        raise HTTPException(status_code=400, detail="Empty file.")

    text_parts: list[str] = []

    try:
        reader = PyPDF2.PdfReader(io.BytesIO(raw))
        for page in reader.pages:
            extracted = page.extract_text() or ""
            if extracted.strip():
                text_parts.append(extracted)
    except Exception:
        text_parts = []

    if not any(p.strip() for p in text_parts):
        try:
            with pdfplumber.open(io.BytesIO(raw)) as pdf:
                for page in pdf.pages:
                    t = page.extract_text() or ""
                    if t.strip():
                        text_parts.append(t)
        except Exception as exc:  # noqa: BLE001
            raise HTTPException(
                status_code=400, detail="Could not extract text from this PDF."
            ) from exc

    combined = "\n\n".join(text_parts).strip()
    if not combined:
        raise HTTPException(
            status_code=400,
            detail="No text found. The PDF may be scanned without an OCR layer.",
        )

    return {"text": combined}
