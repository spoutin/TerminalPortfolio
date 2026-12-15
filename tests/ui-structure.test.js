import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const indexPath = path.join(rootDir, 'public', 'index.html');
const cssPath = path.join(rootDir, 'public', 'style.css');

test('UI Structure: public/index.html and public/style.css exist and are non-empty', () => {
  assert.equal(fs.existsSync(indexPath), true, 'public/index.html should exist');
  assert.equal(fs.existsSync(cssPath), true, 'public/style.css should exist');

  const html = fs.readFileSync(indexPath, 'utf-8');
  const css = fs.readFileSync(cssPath, 'utf-8');

  assert.ok(html.length > 200, 'index.html should not be empty');
  assert.ok(css.length > 500, 'style.css should not be empty');
});

test('UI Structure: public/index.html has semantic HTML5 doctype, meta tags, and font link', () => {
  const html = fs.readFileSync(indexPath, 'utf-8');

  assert.match(html, /<!DOCTYPE\s+html>/i, 'should contain DOCTYPE html');
  assert.match(html, /<html\s+lang=["']en["']/i, 'should have lang="en"');
  assert.match(html, /<meta\s+charset=["']UTF-8["']/i, 'should have charset UTF-8');
  assert.match(
    html,
    /<meta\s+name=["']viewport["']\s+content=["'][^"']*width=device-width[^"']*["']/i,
    'should have responsive viewport meta tag'
  );
  assert.match(html, /<link[^>]*rel=["']stylesheet["'][^>]*href=["']style\.css(?:\?[^"']*)?["']/i, 'should link to style.css');
  assert.match(html, /JetBrains\+Mono/i, 'should import JetBrains Mono font');
  assert.match(html, /<title>[^<]*ablack@macbook[^<]*<\/title>/i, 'title should reflect terminal shell format');
});

test('UI Structure: macOS window chrome exists with traffic lights and title bar', () => {
  const html = fs.readFileSync(indexPath, 'utf-8');

  assert.match(html, /id=["']terminal-window["']/i, 'must contain #terminal-window');
  assert.match(html, /<button[^>]*class=["'][^"']*\bbtn-close\b[^"']*["']/i, 'must contain button.btn-close');
  assert.match(html, /<button[^>]*class=["'][^"']*\bbtn-minimize\b[^"']*["']/i, 'must contain button.btn-minimize');
  assert.match(html, /<button[^>]*class=["'][^"']*\bbtn-zoom\b[^"']*["']/i, 'must contain button.btn-zoom');
  assert.match(html, /ablack@macbook:\s*~\s*\(zsh\)/i, 'must contain window title "ablack@macbook: ~ (zsh)"');
});

test('UI Structure: Terminal body contains #output-container and Powerlevel10k 2-line prompt', () => {
  const html = fs.readFileSync(indexPath, 'utf-8');

  assert.match(html, /id=["']output-container["']/i, 'must contain #output-container');

  // Prompt Line 1: .prompt-line-1 (.os-icon, .dir, .git-status, .timestamp)
  assert.match(html, /class=["'][^"']*\bprompt-line-1\b[^"']*["']/i, 'must contain .prompt-line-1');
  assert.match(html, /class=["'][^"']*\bos-icon\b[^"']*["']/i, 'must contain .os-icon');
  assert.match(html, //, 'must contain Apple OS icon ');
  assert.match(html, /class=["'][^"']*\bdir\b[^"']*["']/i, 'must contain .dir');
  assert.match(html, /class=["'][^"']*\bgit-status\b[^"']*["']/i, 'must contain .git-status');
  assert.match(html, /class=["'][^"']*\btimestamp\b[^"']*["']/i, 'must contain .timestamp');

  // Prompt Line 2: .prompt-line-2 (.prompt-char with ❯, .input-wrapper, #cli-input, cursor)
  assert.match(html, /class=["'][^"']*\bprompt-line-2\b[^"']*["']/i, 'must contain .prompt-line-2');
  assert.match(html, /class=["'][^"']*\bprompt-char\b[^"']*["']/i, 'must contain .prompt-char');
  assert.match(html, /❯/, 'must contain prompt symbol ❯');
  assert.match(html, /class=["'][^"']*\binput-wrapper\b[^"']*["']/i, 'must contain .input-wrapper');
  assert.match(html, /<input[^>]*id=["']cli-input["']/i, 'must contain active input #cli-input');
  assert.match(html, /class=["'][^"']*\bcursor\b[^"']*["']/i, 'must contain blinking cursor element');
});

test('UI Structure: #quick-actions contains touch action chips', () => {
  const html = fs.readFileSync(indexPath, 'utf-8');

  assert.match(html, /id=["']quick-actions["']/i, 'must contain #quick-actions');

  const requiredCommands = ['whoami', 'ls', 'projects', 'resume', 'skills', 'experience', 'contact', 'linkedin', 'help', 'clear'];
  for (const cmd of requiredCommands) {
    const cmdPattern = new RegExp(`data-command=["']${cmd}[^"']*["']`, 'i');
    assert.match(html, cmdPattern, `quick-actions should contain button with command "${cmd}"`);
  }
  assert.match(html, /id=["']scroll-tabs-left["']/i, 'must contain left scroll arrow');
  assert.match(html, /id=["']scroll-tabs-right["']/i, 'must contain right scroll arrow');
  assert.match(html, /id=["']tabs-scroll-track["']/i, 'must contain tabs scroll track');
});

test('UI Structure: public/style.css defines dark macOS theme, typography, and traffic light styles', () => {
  const css = fs.readFileSync(cssPath, 'utf-8');

  // Colors / CSS variables
  assert.match(css, /--bg-window/, 'must define window background variable');
  assert.match(css, /--bg-header/, 'must define header background variable');
  assert.match(css, /--font-mono/, 'must define monospace font stack');
  assert.match(css, /JetBrains Mono/i, 'must reference JetBrains Mono');

  // Traffic lights
  assert.match(css, /\.btn-close\b/, 'must style .btn-close');
  assert.match(css, /\.btn-minimize\b/, 'must style .btn-minimize');
  assert.match(css, /\.btn-zoom\b/, 'must style .btn-zoom');
  assert.match(css, /#terminal-window\b|\.terminal-window\b/, 'must style terminal window container');
});

test('UI Structure: public/style.css defines Powerlevel10k prompt styles and cursor animation', () => {
  const css = fs.readFileSync(cssPath, 'utf-8');

  assert.match(css, /\.prompt-line-1\b/, 'must style .prompt-line-1');
  assert.match(css, /\.os-icon\b/, 'must style .os-icon');
  assert.match(css, /\.dir\b/, 'must style .dir');
  assert.match(css, /\.git-status\b/, 'must style .git-status');
  assert.match(css, /\.timestamp\b/, 'must style .timestamp');

  assert.match(css, /\.prompt-line-2\b/, 'must style .prompt-line-2');
  assert.match(css, /\.prompt-char\b/, 'must style .prompt-char');
  assert.match(css, /\.input-wrapper\b/, 'must style .input-wrapper');
  assert.match(css, /#cli-input\b/, 'must style #cli-input');
  assert.match(css, /\.cursor\b/, 'must style .cursor');
  assert.match(css, /@keyframes\s+[\w-]*blink/i, 'must define blinking cursor keyframes');
});

test('UI Structure: public/style.css defines syntax coloring, scrollbars, and mobile responsiveness', () => {
  const css = fs.readFileSync(cssPath, 'utf-8');

  // Syntax coloring: cyan for dirs, green for prompt, red for error, yellow for commands
  assert.match(css, /--color-dir|text-cyan|\.dir\b/, 'must include cyan styling for directories');
  assert.match(css, /--color-prompt-char|text-green|\.prompt-char\b/, 'must include green styling for prompt');
  assert.match(css, /--color-error|text-red|\.error\b/, 'must include red styling for errors');
  assert.match(css, /--color-cmd|text-yellow|\.cmd\b/, 'must include yellow styling for commands');

  // Custom scrollbars
  assert.match(css, /::-webkit-scrollbar/, 'must style WebKit scrollbar');

  // Quick actions
  assert.match(css, /#quick-actions|\.quick-actions/, 'must style quick actions container');
  assert.match(css, /\.chip-btn/, 'must style chip button');

  // Media queries
  assert.match(css, /@media\s*\([^)]*max-width/, 'must include responsive media queries');
});
