import { NextRequest, NextResponse } from 'next/server';
import { getForm, createSubmission } from '@/lib/db';
import { isSpam, checkRateLimit } from '@/lib/spam';

// The core form submission endpoint
// Usage: <form action="https://formhook.dev/api/f/YOUR_FORM_ID" method="POST">
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ formId: string }> }
) {
  const { formId } = await params;

  // 1. Find form
  const form = getForm(formId);
  if (!form) {
    return NextResponse.json({ error: 'Form not found' }, { status: 404 });
  }

  // 2. Rate limit
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: 'Too many submissions. Try again later.' }, { status: 429 });
  }

  // 3. CORS check
  const origin = request.headers.get('origin') || '';
  const allowedOrigins = String(form.allowed_origins || '*');
  if (allowedOrigins !== '*' && !allowedOrigins.split(',').map(o => o.trim()).includes(origin)) {
    return NextResponse.json({ error: 'Origin not allowed' }, { status: 403 });
  }

  // 4. Parse submission data
  let data: Record<string, unknown>;
  const contentType = request.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    data = await request.json();
  } else if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) {
    const formData = await request.formData();
    data = {};
    formData.forEach((value, key) => {
      if (!key.startsWith('_')) { // Skip system fields
        data[key] = value;
      } else if (key === '_honey' || key === '_honeypot') {
        data[key] = value; // Keep honeypot for spam check
      }
    });
  } else {
    return NextResponse.json({ error: 'Unsupported content type' }, { status: 400 });
  }

  // 5. Spam detection
  if (form.spam_protection && isSpam(data)) {
    // Silent success (don't tell spammers they were caught)
    const redirectUrl = String(form.redirect_url || '');
    if (redirectUrl) {
      return NextResponse.redirect(redirectUrl, 303);
    }
    return NextResponse.json({ success: true });
  }

  // Remove honeypot fields from stored data
  const cleanData = Object.fromEntries(
    Object.entries(data).filter(([k]) => !k.startsWith('_'))
  );

  // 6. Save submission
  createSubmission(formId, cleanData, {
    ip,
    userAgent: request.headers.get('user-agent') || '',
    referrer: request.headers.get('referer') || '',
  });

  // 7. Webhook (fire and forget)
  const webhookUrl = String(form.webhook_url || '');
  if (webhookUrl) {
    fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form_id: formId, form_name: form.name, data: cleanData, submitted_at: new Date().toISOString() }),
    }).catch(() => {});
  }

  // 8. Response
  const redirectUrl = String(form.redirect_url || '');
  if (redirectUrl) {
    return NextResponse.redirect(redirectUrl, 303);
  }

  // CORS headers
  const headers: Record<string, string> = {
    'Access-Control-Allow-Origin': allowedOrigins === '*' ? '*' : origin,
  };

  return NextResponse.json({ success: true, message: 'Submission received!' }, { status: 200, headers });
}

// CORS preflight
export async function OPTIONS(
  request: NextRequest,
  { params }: { params: Promise<{ formId: string }> }
) {
  const { formId } = await params;
  const form = getForm(formId);
  const origin = request.headers.get('origin') || '*';
  const allowed = form ? String(form.allowed_origins || '*') : '*';

  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': allowed === '*' ? '*' : origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}
