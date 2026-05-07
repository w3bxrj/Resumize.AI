import { NextRequest, NextResponse } from 'next/server';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';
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

    // Call LLM using Vercel AI SDK
    const { object } = await generateObject({
      model: google('gemini-2.5-flash'),
      schema: analysisSchema,
      system: `You are an expert technical recruiter and resume reviewer.
You are evaluating a candidate's resume for the role of "${role}".
Analyze the provided resume text and extract structured feedback.
Be brutal but constructive. If the resume is poor, the fit score should be low.
Focus on measurable achievements and strong action verbs for bullet rewrites.
Identify transferable skills the candidate has that are valuable for the target role.
Identify 2-3 transitional or adjacent roles that fit the candidate's profile, especially if the current fit score is low.`,
      prompt: `Here is the candidate's resume text:\n\n${extractedText}`,
    });

    return NextResponse.json({ text: extractedText, analysis: object });

  } catch (error) {
    console.error('Error processing document:', error);
    return NextResponse.json({ error: 'Failed to process document' }, { status: 500 });
  }
}
