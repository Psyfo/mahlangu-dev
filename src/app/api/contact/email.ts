// The notification email for a contact-form message. Messages from this site
// are delivered to the Afrogenitor inbox, so the email is dressed in
// Afrogenitor's notification style (the same layout afrogenitor.com uses for
// its own form: wet-sand ground, bone text, malachite accent, and a seal
// generated from the record id), with a clear "via mahlangu.dev" label so the
// two sources are never confused in the inbox.
//
// Email clients ignore stylesheets and most modern CSS, which is why this is
// a table layout with every style inline.

export const TOPICS = {
  business: {
    label: 'Project or contract',
    eyebrow: 'Project or contract',
  },
  career: {
    label: 'Career or mentoring question',
    eyebrow: 'Career question',
  },
  hello: {
    label: 'Something else',
    eyebrow: 'General',
  },
} as const;

export type Topic = keyof typeof TOPICS;

export function isTopic(value: string): value is Topic {
  return Object.hasOwn(TOPICS, value);
}

export interface ContactRecord {
  id: string;
  hex: string;
  name: string;
  email: string;
  message: string;
  topic: Topic;
  receivedAt: string;
}

const AFROGENITOR = 'https://afrogenitor.com';

const C = {
  wetSand: '#2A241E',
  raised: '#342D26',
  sunken: '#1F1A15',
  line: '#433B33',
  bone: '#EFE8DA',
  muted: '#B5A896',
  malachiteLit: '#3FA883',
  onAccent: '#1A1510',
} as const;

const TEXT = "'Hanken Grotesk',Helvetica,Arial,sans-serif";
const DATA = "'Azeret Mono',Menlo,Consolas,monospace";
const DISPLAY = "'Ojuju','Hanken Grotesk',Helvetica,Arial,sans-serif";

const receivedFormat = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Johannesburg',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

// FNV-1a, the same hash afrogenitor.com uses for record ids and seals. Using
// it here means https://afrogenitor.com/seal/<id> draws a seal for messages
// that arrived through this site too.
export function fnv1a(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function recordId(name: string, email: string, message: string, receivedAt: string) {
  const id = `msg:${fnv1a(`${name}|${email}|${message}`).toString(16)}:${receivedAt.slice(0, 10)}`;
  const hex = `0x${fnv1a(id).toString(16).padStart(8, '0')}`;
  return { id, hex };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function contactEmailSubject(record: ContactRecord) {
  const name = record.name.replace(/\s+/g, ' ');
  return `${name} via mahlangu.dev · ${TOPICS[record.topic].eyebrow} · ${record.id}`;
}

export function contactEmailText(record: ContactRecord) {
  return [
    `${record.name} <${record.email}> wrote in through mahlangu.dev:`,
    '',
    record.message,
    '',
    `Topic: ${TOPICS[record.topic].label}`,
    `Record ${record.id} · ${record.hex}`,
    `Received ${record.receivedAt}`,
    '',
    'Reply to this email to answer them directly.',
  ].join('\n');
}

export function contactEmailHtml(record: ContactRecord) {
  const subject = contactEmailSubject(record);
  const name = escapeHtml(record.name);
  const firstName = escapeHtml(record.name.split(/\s+/)[0]);
  const email = escapeHtml(record.email);
  const message = escapeHtml(record.message).replace(/\r?\n/g, '<br>');
  const topic = TOPICS[record.topic];
  const received = `${receivedFormat.format(new Date(record.receivedAt))} SAST`;
  const sealSrc = `${AFROGENITOR}/seal/${encodeURIComponent(record.id)}`;
  const replyHref = `mailto:${encodeURIComponent(record.email)}?subject=${encodeURIComponent(
    'Re: your message via mahlangu.dev',
  )}`;

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>${escapeHtml(subject)}</title>
<link href="https://fonts.googleapis.com/css2?family=Ojuju:wght@600&family=Hanken+Grotesk:wght@400;600&family=Azeret+Mono:wght@400;500&display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:${C.wetSand};">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(record.message.slice(0, 140))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.wetSand}" style="background:${C.wetSand};">
<tr><td align="center" style="padding:40px 16px 48px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
<tr><td style="padding-bottom:40px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="vertical-align:middle;"><a href="${AFROGENITOR}" style="text-decoration:none;"><img src="${AFROGENITOR}/brand/lockup-bone.png" width="140" height="28" alt="afrogenitor" style="display:block;border:0;"></a></td>
<td align="right" style="vertical-align:middle;font-family:${DATA};font-size:11px;letter-spacing:0.04em;color:${C.muted};">via <a href="https://mahlangu.dev" style="color:${C.bone};text-decoration:none;">~/mahlangu<span style="color:${C.malachiteLit};">.dev</span></a></td>
</tr></table>
</td></tr>
<tr><td style="padding-bottom:12px;font-family:${DATA};font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:${C.malachiteLit};">${escapeHtml(topic.eyebrow)} &nbsp;·&nbsp; mahlangu.dev</td></tr>
<tr><td style="padding-bottom:28px;font-family:${DISPLAY};font-size:32px;line-height:1.15;font-weight:600;color:${C.bone};">${name} wrote in.</td></tr>
<tr><td bgcolor="${C.raised}" style="background:${C.raised};border-radius:6px;padding:24px;">
<div style="font-family:${TEXT};font-size:16px;line-height:1.6;color:${C.bone};">${message}</div>
<div style="margin-top:20px;padding-top:16px;border-top:1px solid ${C.line};font-family:${DATA};font-size:12px;letter-spacing:0.03em;color:${C.muted};">${name} &nbsp;·&nbsp; <a href="mailto:${email}" style="color:${C.malachiteLit};text-decoration:none;">${email}</a></div>
</td></tr>
<tr><td style="padding-top:20px;">
<a href="${replyHref}" style="display:inline-block;background:${C.malachiteLit};color:${C.onAccent};font-family:${DATA};font-size:13px;font-weight:500;letter-spacing:0.02em;text-decoration:none;padding:12px 20px;border-radius:4px;">Reply to ${firstName}</a>
</td></tr>
<tr><td style="padding-top:24px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.sunken}" style="background:${C.sunken};border-radius:6px;">
<tr>
<td width="96" style="padding:16px 0 16px 16px;vertical-align:middle;"><img src="${sealSrc}" width="96" height="96" alt="Seal ${record.hex}" style="display:block;border:0;"></td>
<td style="padding:16px;vertical-align:middle;">
<div style="font-family:${TEXT};font-size:15px;font-weight:600;color:${C.bone};">Received through the personal site.</div>
<div style="margin-top:6px;font-family:${DATA};font-size:11px;letter-spacing:0.04em;line-height:1.7;color:${C.muted};">${escapeHtml(record.id)}<br>${record.hex} &nbsp;·&nbsp; ${escapeHtml(topic.label)}<br>${received}</div>
</td>
</tr>
</table>
</td></tr>
<tr><td style="padding-top:40px;font-family:${DATA};font-size:10px;letter-spacing:0.1em;line-height:1.8;text-transform:uppercase;color:${C.muted};">origin · lineage · relation<br>Afrogenitor (Pty) Ltd · Reg. 2026/092615/07 · Cape Town, South Africa</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}
