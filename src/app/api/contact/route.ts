import { NextResponse } from 'next/server';

import {
  contactEmailHtml,
  contactEmailSubject,
  contactEmailText,
  isTopic,
  recordId,
  type ContactRecord,
} from './email';

// Contact-form messages are delivered to the Afrogenitor inbox through Zoho
// CPaaS (Zoho's transactional email API), the same account afrogenitor.com
// uses. Only the API key is a secret; the rest have working defaults.
const BASE_URL = process.env.ZOHO_CPAAS_BASE_URL ?? 'https://cpaas.zoho.eu';
const FROM_ADDRESS = process.env.CONTACT_FROM_ADDRESS ?? 'contact@afrogenitor.com';
const TO_ADDRESS = process.env.CONTACT_TO_ADDRESS ?? 'contact@afrogenitor.com';
const AUTH_PREFIX = 'Zoho-enczapikey';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Simple per-IP rate limit; fine for a single long-lived Node process
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

export async function POST(req: Request) {
  const apiKey = process.env.ZOHO_CPAAS_EMAIL_API_KEY?.trim();
  if (!apiKey) {
    console.error('Contact form is missing ZOHO_CPAAS_EMAIL_API_KEY');
    return NextResponse.json(
      {
        error:
          'Contact form is not configured. Please email contact@afrogenitor.com directly.',
      },
      { status: 503 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim();
  const message = String(body.message ?? '').trim();
  const honeypot = String(body.company ?? '').trim();
  const topicInput = String(body.topic ?? '').trim();
  const topic = isTopic(topicInput) ? topicInput : 'hello';

  // Bots fill the hidden field; pretend success and drop it
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!name || name.length > 120) {
    return NextResponse.json({ error: 'Please provide your name.' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json({ error: 'Please provide a valid email.' }, { status: 400 });
  }
  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: 'Message must be between 10 and 5000 characters.' },
      { status: 400 },
    );
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json(
      {
        error:
          'Too many messages. Please try again later or email contact@afrogenitor.com directly.',
      },
      { status: 429 },
    );
  }

  const receivedAt = new Date().toISOString();
  const record: ContactRecord = {
    ...recordId(name, email, message, receivedAt),
    name,
    email,
    message,
    topic,
    receivedAt,
  };

  let res: Response;
  try {
    res = await fetch(new URL('/v1.1/email', BASE_URL), {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'content-type': 'application/json',
        authorization: apiKey.startsWith(AUTH_PREFIX) ? apiKey : `${AUTH_PREFIX} ${apiKey}`,
      },
      body: JSON.stringify({
        from: { address: FROM_ADDRESS, name: 'mahlangu.dev' },
        to: [{ email_address: { address: TO_ADDRESS, name: 'Afrogenitor' } }],
        reply_to: [{ address: email, name }],
        subject: contactEmailSubject(record),
        htmlbody: contactEmailHtml(record),
        textbody: contactEmailText(record),
        client_reference: record.id,
      }),
      signal: AbortSignal.timeout(8000),
    });
  } catch (err) {
    console.error('Zoho CPaaS request failed', err);
    return NextResponse.json(
      {
        error:
          'Could not send your message right now. Please email contact@afrogenitor.com directly.',
      },
      { status: 502 },
    );
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    console.error(`Zoho CPaaS rejected the message (${res.status}): ${detail}`);
    return NextResponse.json(
      {
        error:
          'Could not send your message right now. Please email contact@afrogenitor.com directly.',
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true, id: record.id });
}
