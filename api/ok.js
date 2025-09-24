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
    const token = "8034406187:AAGhc7QQKOHcvajc1NU2UWPVo-oKUKxsLTQ";
    const chatId = "5850931697";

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
