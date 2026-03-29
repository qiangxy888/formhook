import { NextRequest, NextResponse } from 'next/server';
import { getForm, getSubmissions, getSubmissionCount } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const form = getForm(id);
  if (!form) return NextResponse.json({ error: 'Form not found' }, { status: 404 });

  const limit = parseInt(request.nextUrl.searchParams.get('limit') || '50');
  const offset = parseInt(request.nextUrl.searchParams.get('offset') || '0');

  const submissions = getSubmissions(id, limit, offset);
  const total = getSubmissionCount(id);

  return NextResponse.json({
    submissions: submissions.map(s => ({
      ...s,
      data: typeof s.data === 'string' ? JSON.parse(s.data as string) : s.data,
    })),
    total,
    limit,
    offset,
  });
}
