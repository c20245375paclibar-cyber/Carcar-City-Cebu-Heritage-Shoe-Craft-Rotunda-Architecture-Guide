import type { APIRoute } from 'astro';
import { Resend } from 'resend';

export const prerender = false;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const name = String(data.name ?? '').trim();
    const email = String(data.email ?? '').trim();
    const subject = String(data.subject ?? 'Website inquiry').trim();
    const message = String(data.message ?? '').trim();
    const website = String(data.website ?? '').trim();

    if (website) {
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!name || !emailPattern.test(email) || !message) {
      return new Response(
        JSON.stringify({ error: 'Please provide your name, a valid email, and a message.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' },
      });
    }

    if (name.length > 100 || subject.length > 150 || message.length > 3000) {
      return new Response(
        JSON.stringify({ error: 'Please shorten the submitted fields.' }),
        { status: 400, headers: { 'Content-Type': 'application/json' },
      });
    }

    const apiKey = import.meta.env.RESEND_API_KEY;
    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: 'Email service is not configured.' }),
        { status: 503, headers: { 'Content-Type': 'application/json' },
      });
    }

    const resend = new Resend(apiKey);
    const to = import.meta.env.CONTACT_TO_EMAIL || 'c20245375.paclibar@csav.edu.ph';
    const from = import.meta.env.CONTACT_FROM_EMAIL || 'c20245375.paclibar@csav.edu.ph';

    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `${subject} — ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });

    if (result.error) {
      return new Response(
        JSON.stringify({ error: 'The email service could not send your message.' }),
        { status: 502, headers: { 'Content-Type': 'application/json' },
      });
    }

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(
      JSON.stringify({ error: 'Unable to process this message.' }),
      { status: 500, headers: { 'Content-Type': 'application/json' },
    });
  }
};
