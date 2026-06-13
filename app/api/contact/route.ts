import { Resend } from 'resend';

// Where the "new interest" notifications are delivered.
// NOTE: In Resend test mode (no verified domain) you can ONLY deliver to your own
// Resend account email. Once you verify illuminaticonsulting.ai at resend.com/domains,
// set NOTIFY_EMAIL=palak.makwana@illuminaticonsulting.ai in .env.local.
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || 'palakmakwana95@gmail.com';
// Must be a verified Resend domain in production. Falls back to Resend's test sender.
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'Illuminati Website <onboarding@resend.dev>';

export async function POST(request: Request) {
  let payload: { firstName?: string; lastName?: string; email?: string };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request body' }, { status: 400 });
  }

  const firstName = payload.firstName?.trim();
  const lastName = payload.lastName?.trim();
  const email = payload.email?.trim();

  if (!firstName || !lastName || !email) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const fullName = `${firstName} ${lastName}`;
  const emailText = `${fullName}, ${email} has raised interest in us on our website. Get back to them.`;

  // Instantiate the client lazily so a missing key never breaks the build —
  // only requests fail (with a clear message) until RESEND_API_KEY is set.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set — cannot send notification email.');
    return Response.json({ error: 'Email service is not configured' }, { status: 503 });
  }
  const resend = new Resend(apiKey);

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: NOTIFY_EMAIL,
      replyTo: email,
      subject: 'New query on website',
      text: emailText,
    });

    if (error) {
      console.error('Resend error:', error);
      return Response.json({ error: 'Failed to send notification email' }, { status: 502 });
    }
  } catch (err) {
    console.error('Contact email failed:', err);
    return Response.json({ error: 'Failed to send notification email' }, { status: 502 });
  }

  return Response.json({ ok: true });
}
