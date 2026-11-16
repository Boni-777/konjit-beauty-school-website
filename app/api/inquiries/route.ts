import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || !body.name || !body.phone || !body.program) {
    return NextResponse.json({ error: 'Please complete your name, phone, and program.' }, { status: 400 });
  }
  if (!supabase) return NextResponse.json({ error: 'The enquiry form is temporarily unavailable. Please try again later.' }, { status: 503 });
  const { error } = await supabase.from('inquiries').insert({
    name: String(body.name).slice(0, 120), phone: String(body.phone).slice(0, 40),
    email: body.email ? String(body.email).slice(0, 160) : null,
    program: String(body.program).slice(0, 120), message: body.message ? String(body.message).slice(0, 2000) : null,
  });
  if (error) return NextResponse.json({ error: 'We could not send that just now. Please try again later.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
