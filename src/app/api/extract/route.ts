import { NextRequest, NextResponse } from 'next/server';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import { analyzeWithPanel } from '@/lib/ai/orchestrator';

// Allow this API route to run for up to 60 seconds
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const role = formData.get('role') as string | null;

    if (!file || !role) {
      return NextResponse.json({ success: false, error: 'File and role are required' }, { status: 400 });
    }

    let buffer: Buffer;
    try {
      buffer = Buffer.from(await file.arrayBuffer());
    } catch (e) {
      return NextResponse.json({ success: false, error: 'Failed to read file buffer' }, { status: 400 });
    }

    let extractedText = '';

    try {
      if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
        const data = await pdfParse(buffer);
        extractedText = data.text;
      } else if (
        file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || 
        file.name.toLowerCase().endsWith('.docx')
      ) {
        const result = await mammoth.extractRawText({ buffer });
        extractedText = result.value;
      } else if (file.type === 'text/plain' || file.name.toLowerCase().endsWith('.txt')) {
        extractedText = buffer.toString('utf-8');
      } else {
        return NextResponse.json({ success: false, error: 'Unsupported file type. Only PDF, DOCX, and TXT are supported.' }, { status: 400 });
      }
    } catch (e) {
      return NextResponse.json({ success: false, error: 'Failed to extract text from document' }, { status: 500 });
    }

    if (!extractedText || extractedText.trim().length < 10) {
      return NextResponse.json({ success: false, error: 'Document appears to be empty or unreadable' }, { status: 400 });
    }

    // Performance Optimization: Trim and clean text to save tokens
    const cleanedText = extractedText
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 6000);

    // Call LLM using our new multi-model Hiring Panel orchestrator
    try {
      const object = await analyzeWithPanel(role, cleanedText);
      return NextResponse.json({ 
        success: true, 
        text: cleanedText, 
        analysis: object,
        grounding: {
          overallIntegrityScore: object.overallIntegrityScore,
          claims: object.groundingClaims
        }
      });
    } catch (aiError: any) {
      console.error('AI Panel Execution Failed:', aiError.message || aiError);
      return NextResponse.json(
        { success: false, error: aiError.message === "AI analysis temporarily unavailable" ? aiError.message : "AI analysis temporarily unavailable" }, 
        { status: 503 }
      );
    }

  } catch (globalError: any) {
    console.error('Global Route Error:', globalError);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred. Please try again.' }, 
      { status: 500 }
    );
  }
}
