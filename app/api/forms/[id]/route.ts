import { NextRequest, NextResponse } from 'next/server';
import { getForm, updateForm, deleteForm } from '@/lib/db';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const form = getForm(id);
  if (!form) return NextResponse.json({ error: 'Form not found' }, { status: 404 });
  return NextResponse.json(form);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const form = getForm(id);
  if (!form) return NextResponse.json({ error: 'Form not found' }, { status: 404 });

  const body = await request.json();
  updateForm(id, body);
  return NextResponse.json({ message: 'Updated' });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  deleteForm(id);
  return NextResponse.json({ message: 'Deleted' });
}
