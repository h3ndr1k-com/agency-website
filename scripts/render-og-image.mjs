#!/usr/bin/env node
/**
 * Regenerates public/og-image.png (1200x630) from scripts/og-card.html.
 * Run with `npm run og-image` when the share card copy changes.
 * Needs local Chrome. Vercel does not run this; the PNG is committed.
 */
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const cardUrl = pathToFileURL(join(root, 'scripts', 'og-card.html')).href;
const outPath = join(root, 'public', 'og-image.png');
const WIDTH = 1200;
const HEIGHT = 630;

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

const chrome = spawn(
    'google-chrome',
    [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--hide-scrollbars',
        '--remote-debugging-port=9333',
        '--user-data-dir=/tmp/chrome-og-card',
        'about:blank',
    ],
    { stdio: 'ignore' }
);

try {
    for (let i = 0; i < 40; i++) {
        try {
            const res = await fetch('http://127.0.0.1:9333/json/version');
            if (res.ok) break;
        } catch {
            /* chrome still starting */
        }
        if (i === 39) throw new Error('Chrome did not open a debug port');
        await sleep(150);
    }

    const target = await (await fetch('http://127.0.0.1:9333/json/new', { method: 'PUT' })).json();
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
        ws.addEventListener('open', resolve);
        ws.addEventListener('error', reject);
    });

    let seq = 0;
    const pending = new Map();
    ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(ev.data);
        if (msg.id && pending.has(msg.id)) {
            pending.get(msg.id)(msg);
            pending.delete(msg.id);
        }
    });
    const send = (method, params = {}) =>
        new Promise((resolve, reject) => {
            const id = ++seq;
            pending.set(id, (msg) => (msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result)));
            ws.send(JSON.stringify({ id, method, params }));
        });

    await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', {
        width: WIDTH,
        height: HEIGHT,
        deviceScaleFactor: 1,
        mobile: false,
    });
    await send('Page.navigate', { url: cardUrl });
    await sleep(800);
    const { data } = await send('Page.captureScreenshot', {
        format: 'png',
        clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT, scale: 1 },
    });
    writeFileSync(outPath, Buffer.from(data, 'base64'));
    ws.close();
    console.log('wrote', outPath);
} finally {
    chrome.kill();
}
