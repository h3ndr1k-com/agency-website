#!/usr/bin/env node
/**
 * Fail when site copy contains an em dash, an en dash, or a spaced hyphen (" - ").
 * Scans user-visible strings in the site sources. Comments are skipped.
 * Compound hyphens such as "AI-ready" are allowed.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const RULES = [
    { name: 'em dash', re: /\u2014/ },
    { name: 'en dash', re: /\u2013/ },
    // Punctuation between words. Shader math such as "tg - GATHER_START" is not copy.
    {
        name: 'spaced hyphen',
        re: /(?<![A-Za-z_])(?:[A-Z]{2,}|[A-Za-z][a-z]+) - (?:[A-Z]{2,}|[A-Za-z][a-z]+)(?![A-Za-z_])/,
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
    return [...src, ...api, join(from, 'index.html'), ...pub];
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
                    buf += cleaned[j + 1] || '';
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
    return fragments;
}

export function findCopyIssues(source, ext) {
    const hits = [];
    for (const fragment of copyFragments(source, ext)) {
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

export function scanSiteCopy(from = root) {
    const issues = [];
    for (const path of siteCopyFiles(from)) {
        const ext = extname(path);
        const source = readFileSync(path, 'utf8');
        for (const hit of findCopyIssues(source, ext)) {
            issues.push({ file: relative(from, path), ...hit });
        }
    }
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
