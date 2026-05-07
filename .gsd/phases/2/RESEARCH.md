# Phase 2 Research: Resume Text Extraction

## Problem Statement
We need to extract raw text from uploaded resumes (PDF, DOCX, TXT) within a stateless Next.js API route. The extraction must be fast and work server-side without native dependencies that might break in serverless environments.

## Options Considered
1. **PDF**:
   - `pdf-parse`: The standard, relies on pdf.js. Easy to use with `Buffer`, works well serverless.
   - `pdfjs-dist`: Lower-level, larger bundle. 
   - **Decision**: `pdf-parse` is the simplest and most robust for plain text extraction.

2. **DOCX**:
   - `mammoth`: Standard for converting .docx to HTML/text. Fast and entirely JS-based.
   - **Decision**: Use `mammoth.extractRawText()`.

3. **TXT**:
   - Native Node.js `Buffer.toString('utf-8')`.

## Conclusion
We will install `pdf-parse` and `mammoth`. The API route will read the `FormData` file, convert it to an ArrayBuffer, and route it to the appropriate parser based on the MIME type or extension.
