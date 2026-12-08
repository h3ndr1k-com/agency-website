#!/usr/bin/env node
/**
 * Fail when site copy contains an em dash, an en dash, or a spaced hyphen (" - ").
 * Scans user-visible strings in the site sources. Comments are skipped.
 * Compound hyphens such as "AI-ready" are allowed.
 * Does not OCR image pixels. A picture can still draw forbidden words.
 * Alt text, SVG source, and PNG text chunks are checked. Pixel art is not.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const RULES = [
    { name: 'em dash', re: /\u2014/ },
    { name: 'en dash', re: /\u2013/ },
    // Punctuation between words, including extra spaces. Shader math such as "tg - GATHER_START" is not copy.
    {
        name: 'spaced hyphen',
        re: /(?<![A-Za-z_])(?:[A-Z]{2,}|[A-Za-z][a-z]+)\s+-\s+(?:[A-Z]{2,}|[A-Za-z][a-z]+)(?![A-Za-z_])/,
    },
    // Prices: "$5,000 - $10,000" or "5,000 - 10,000". Decimals such as "3.0 - 2.0" are not prices.
    {
        name: 'spaced hyphen',
        re: /\$(?:\d{1,3}(?:,\d{3})*|\d+)\s+-\s+\$\d|\b\d{1,3}(?:,\d{3})+\s+-\s+\d{1,3}(?:,\d{3})+/,
    },
];

function walk(dir, acc = []) {
    for (const name of readdirSync(dir)) {
        if (name === 'node_modules' || name === 'dist' || name.startsWith('.')) continue;
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path, acc);
        else acc.push(path);
    }
    return acc;
}

export function siteCopyFiles(from = root) {
    const src = walk(join(from, 'src')).filter((path) => {
        const ext = extname(path);
        return ext === '.js' || ext === '.jsx';
    });
    const api = walk(join(from, 'api')).filter((path) => extname(path) === '.js' && !path.endsWith('.test.js'));
    const pub = walk(join(from, 'public')).filter((path) => {
        const ext = extname(path);
        return ext === '.html' || ext === '.xml';
    });
    const files = [...src, ...api, join(from, 'index.html'), join(from, 'scripts', 'og-card.html'), ...pub];
    const notFound = join(from, 'not-found-html.js');
    if (statExists(notFound)) files.push(notFound);
    return files;
}

function statExists(path) {
    try {
        return statSync(path);
    } catch {
        return null;
    }
}

function stripTemplateExpressions(value) {
    let out = '';
    let i = 0;
    while (i < value.length) {
        if (value[i] === '$' && value[i + 1] === '{') {
            let depth = 1;
            i += 2;
            while (i < value.length && depth > 0) {
                if (value[i] === '{') depth += 1;
                else if (value[i] === '}') depth -= 1;
                i += 1;
            }
            continue;
        }
        out += value[i];
        i += 1;
    }
    return out;
}

/** String literals and JSX/HTML text. Comments and ${expressions} are not copy. */
export function copyFragments(source, ext) {
    const withoutBlock = source.replace(/\/\*[\s\S]*?\*\//g, ' ');
    const cleaned = withoutBlock.replace(/<!--[\s\S]*?-->/g, ' ');
    if (ext === '.html' || ext === '.xml') {
        const visible = cleaned.replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<script[\s\S]*?<\/script>/gi, ' ');
        return [visible];
    }

    const fragments = [];
    let i = 0;
    let code = '';
    while (i < cleaned.length) {
        const c = cleaned[i];
        const next = cleaned[i + 1];
        if (c === '/' && next === '/') {
            const end = cleaned.indexOf('\n', i);
            code += ' ';
            i = end === -1 ? cleaned.length : end;
            continue;
        }
        if (c === '"' || c === "'" || c === '`') {
            let j = i + 1;
            let buf = '';
            while (j < cleaned.length) {
                if (cleaned[j] === '\\') {
                    const nxt = cleaned[j + 1] || '';
                    if (nxt === 'u' && /^[0-9a-fA-F]{4}/.test(cleaned.slice(j + 2, j + 6))) {
                        buf += String.fromCharCode(parseInt(cleaned.slice(j + 2, j + 6), 16));
                        j += 6;
                        continue;
                    }
                    buf += nxt;
                    j += 2;
                    continue;
                }
                if (cleaned[j] === c) break;
                buf += cleaned[j];
                j += 1;
            }
            fragments.push(c === '`' ? stripTemplateExpressions(buf) : buf);
            code += ' ';
            i = j + 1;
            continue;
        }
        code += c;
        i += 1;
    }

    const textRe = />([^<{]+)</g;
    let match;
    while ((match = textRe.exec(code))) {
        const text = match[1].trim();
        if (text) fragments.push(text);
    }
    fragments.push(...joinedJsxText(cleaned));
    return fragments;
}

/** Collapse whitespace-only JSX expressions so "Spec{' '}Reviewer" is one phrase. */
function joinedJsxText(source) {
    const collapsed = source.replace(/\{\s*(?:['"`]\s*['"`])?\s*\}/g, ' ');
    const parts = [];
    const re = />([^<]{1,500})</g;
    let match;
    while ((match = re.exec(collapsed))) {
        const text = match[1].replace(/\{[^{}]*\}/g, ' ').replace(/\s+/g, ' ').trim();
        if (!text || /[{};]|const |function |return |=>/.test(text)) continue;
        parts.push(text);
    }
    return parts;
}

export function normalizeCopy(text) {
    return String(text)
        .replace(/\\u2014/gi, '\u2014')
        .replace(/\\u2013/gi, '\u2013')
        .replace(/&mdash;|&#8212;|&#x2014;/gi, '\u2014')
        .replace(/&ndash;|&#8211;|&#x2013;/gi, '\u2013');
}

export function findCopyIssues(source, ext) {
    const hits = [];
    for (const raw of copyFragments(source, ext)) {
        const fragment = normalizeCopy(raw);
        for (const rule of RULES) {
            if (rule.re.test(fragment)) {
                const index = fragment.search(rule.re);
                const start = Math.max(0, index - 24);
                hits.push({
                    rule: rule.name,
                    sample: fragment.slice(start, index + 24).replace(/\s+/g, ' ').trim(),
                });
            }
        }
        if (/spec reviewer/i.test(fragment)) {
            hits.push({ rule: 'Spec Reviewer', sample: 'Spec Reviewer' });
        }
    }
    return hits;
}

/** tEXt / iTXt / zTXt only. This does not OCR pixels. */
export function pngTextMetadata(buf) {
    if (buf.length < 8 || buf[0] !== 0x89 || buf.toString('ascii', 1, 4) !== 'PNG') return '';
    let offset = 8;
    let text = '';
    while (offset + 12 <= buf.length) {
        const len = buf.readUInt32BE(offset);
        const type = buf.toString('ascii', offset + 4, offset + 8);
        const start = offset + 8;
        const end = start + len;
        if (end + 4 > buf.length) break;
        const data = buf.subarray(start, end);
        if (type === 'tEXt' || type === 'zTXt' || type === 'iTXt') text += `${data.toString('utf8')}\n`;
        offset = end + 4;
        if (type === 'IEND') break;
    }
    return text;
}

export function pngSize(buf) {
    if (buf.length < 24 || buf.toString('ascii', 12, 16) !== 'IHDR') return null;
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function imageFiles(from) {
    const pub = join(from, 'public');
    return walk(pub).filter((path) => /\.(png|jpe?g|webp|svg|gif)$/i.test(path));
}

export function scanImageMetadata(from = root) {
    const issues = [];
    for (const path of imageFiles(from)) {
        const ext = extname(path).toLowerCase();
        const buf = readFileSync(path);
        // PNG text chunks and SVG source. JPEG bytes are not decoded, and pixels are not OCR'd.
        let meta = '';
        if (ext === '.png') meta = pngTextMetadata(buf);
        else if (ext === '.svg') meta = buf.toString('utf8');
        else continue;
        if (/spec reviewer/i.test(normalizeCopy(meta))) {
            issues.push({ file: relative(from, path), rule: 'Spec Reviewer', sample: 'image metadata' });
        }
    }
    return issues;
}

export function scanSiteCopy(from = root) {
    const issues = [];
    for (const path of siteCopyFiles(from)) {
        const ext = extname(path);
        const source = readFileSync(path, 'utf8');
        for (const hit of findCopyIssues(source, ext)) {
            issues.push({ file: relative(from, path), ...hit });
        }
    }
    issues.push(...scanImageMetadata(from));
    return issues;
}

const isDirectRun = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isDirectRun) {
    const issues = scanSiteCopy();
    if (issues.length === 0) {
        console.log('copy check passed');
    } else {
        for (const issue of issues) {
            console.error(`${issue.file}: ${issue.rule}: ${issue.sample}`);
        }
        process.exit(1);
    }
}
