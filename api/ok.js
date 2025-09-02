// api/ok.js — Vercel Node.js Serverless Function

export default async function handler(req, res) {
  // Send OK response immediately
  res.status(200).send('OK');

  try {
    // Extract IP
    const fwd = req.headers['x-forwarded-for'] || '';
    const ipRaw = Array.isArray(fwd) ? fwd[0] : fwd.split(',')[0] || req.socket?.remoteAddress || 'unknown';
    const ip = ipRaw.replace(/^::ffff:/, '');

    const ua = req.headers['user-agent'] || 'unknown';
    const path = req.url || '/api/ok';
    const ts = new Date().toISOString();

    // Build message
    const text =
      `🔔 New hit on ${path}\n` +
      `• IP: ${ip}\n` +
      `• UA: ${ua}\n` +
      `• Time: ${ts}`;

    // Telegram bot details (⚠️ hardcoded)
    const token = "7350462424:AAH3r7Ed48ZvkkV6QVq6eApL_2yfwpeXTO0";
    const chatId = "5309088318";

    // Send to Telegram
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text })
    });
  } catch (err) {
    console.error('Telegram notify failed:', err);
  }
}
