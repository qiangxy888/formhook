import { NextRequest, NextResponse } from 'next/server';
import { createForm, getFormsByEmail } from '@/lib/db';

// List forms
export async function GET(request: NextRequest) {
  const email = request.nextUrl.searchParams.get('email');
  if (!email) return NextResponse.json({ error: 'email param required' }, { status: 400 });
  const forms = getFormsByEmail(email);
  return NextResponse.json({ forms });
}

// Create form
export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email } = body;
  if (!name || !email) {
    return NextResponse.json({ error: 'name and email are required' }, { status: 400 });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  const id = createForm(name, email);

  return NextResponse.json({
    id,
    endpoint: `${process.env.NEXT_PUBLIC_APP_URL || 'https://formhook.dev'}/api/f/${id}`,
    message: 'Form created! Use the endpoint as your form action.',
  }, { status: 201 });
}
