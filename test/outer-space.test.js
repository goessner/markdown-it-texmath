'use strict';

const assert = require('assert');
const katex = require('katex');
const markdownIt = require('markdown-it');
const tm = require('../texmath.js');

const md = markdownIt({ html: true }).use(tm, {
    engine: katex,
    delimiters: 'dollars',
    outerSpace: true
});

// Inline math allowed at start/end of line, with tabs, and with standard space/punctuation
for (const src of [
    '$x$',
    'foo $x$ bar',
    'foo\n$x$ bar',
    'foo\r\n$x$ bar',
    'foo $x$\nbar',
    'foo\n$x$\nbar',
    'foo\t$x$\tbar',
    'foo $x$, bar',
    'foo $x$.',
    'foo $x$;'
]) {
    const html = md.render(src);
    assert(html.includes('<eq>'), `Expected inline math for: ${JSON.stringify(src)}, got: ${html}`);
}

// Inline math still rejected when directly adjacent to non-whitespace characters
for (const src of [
    'foo$x$bar',
    'a$x$ bar',
    'foo $x$b',
    '10$x$ bar'
]) {
    const html = md.render(src);
    assert(!html.includes('<eq>'), `Expected plain text for: ${JSON.stringify(src)}, got: ${html}`);
}

console.log('outer-space tests passed');
