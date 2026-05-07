import { NextRequest, NextResponse } from 'next/server';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import { generateWithFallback } from '@/lib/ai-models';
import { analysisSchema } from '@/lib/schema';

// Allow this API route to run for up to 60 seconds
export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const role = formData.get('role') as string | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    if (!role) {
      return NextResponse.json({ error: 'No target role provided' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    let extractedText = '';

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
      return NextResponse.json({ error: 'Unsupported file type. Only PDF, DOCX, and TXT are supported.' }, { status: 400 });
    }

    // Performance Optimization: Trim and clean text to save tokens
    const cleanedText = extractedText
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 6000);

    // Call LLM using our resilient orchestration utility
    const object = await generateWithFallback({
      system: `You are an expert technical recruiter and resume reviewer.
You are evaluating a candidate's resume for the role of "${role}".
Analyze the provided resume text and extract structured feedback.
Be brutal but constructive. If the resume is poor, the fit score should be low.
Focus on measurable achievements and strong action verbs for bullet rewrites.
Identify transferable skills the candidate has that are valuable for the target role.
Identify 2-3 transitional or adjacent roles that fit the candidate's profile, especially if the current fit score is low.`,
      prompt: `Here is the candidate's resume text:\n\n${cleanedText}`,
    });

    return NextResponse.json({ text: cleanedText, analysis: object });

  } catch (error: any) {
    console.error('Error processing document:', error);
    
    // Mask specific provider errors (429, 503, etc.) with user-friendly messages
    const status = error?.status || 500;
    
    if (status === 429 || status === 503 || error.message?.includes('model') || error.message?.includes('limit')) {
      return NextResponse.json(
        { error: 'AI systems are currently busy. Retrying analysis...' }, 
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: 'Analysis failed. Please try again with a different file.' }, 
      { status: 500 }
    );
  }
}
