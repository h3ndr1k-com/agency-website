/**
 * Optional capture for /ai-ready results.
 * Forwards JSON to AI_READY_WEBHOOK_URL when set (intended for n8n later).
 * If the env var is unset, still returns ok so the UI can show results.
 * Never logs the webhook URL or other secrets.
 */
import { readJson, send } from './_lib/http.js';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return send(res, 405, { ok: false, error: 'Method not allowed' });
    }

    let body;
    try {
        body = await readJson(req);
    } catch {
        return send(res, 400, { ok: false, error: 'Expected JSON' });
    }

    if (!body || typeof body !== 'object') {
        return send(res, 400, { ok: false, error: 'Expected an object payload' });
    }

    const webhookUrl = process.env.AI_READY_WEBHOOK_URL;
    if (!webhookUrl) {
        return send(res, 200, { ok: true, forwarded: false });
    }

    try {
        const upstream = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(body),
        });
        if (!upstream.ok) {
            console.error('ai-ready-submit forward failed', upstream.status);
            return send(res, 200, { ok: true, forwarded: false });
        }
        return send(res, 200, { ok: true, forwarded: true });
    } catch (err) {
        console.error('ai-ready-submit forward error', err && err.message ? err.message : 'failed');
        return send(res, 200, { ok: true, forwarded: false });
    }
}
