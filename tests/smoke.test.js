import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

/**
 * MIME type mapping for static file server smoke test.
 */
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

/**
 * Creates a lightweight static file server for smoke testing public directory assets.
 */
function createStaticServer() {
  return http.createServer((req, res) => {
    const rawPath = req.url ? req.url.split('?')[0] : '/';
    const decodedPath = decodeURIComponent(rawPath);
    const normalizedPath = decodedPath === '/' ? '/index.html' : decodedPath;
    const safePath = path.normalize(normalizedPath).replace(/^(\.\.[/\\])+/, '');
    const filePath = path.join(publicDir, safePath);

    // Prevent directory traversal outside publicDir
    if (!filePath.startsWith(publicDir)) {
      res.writeHead(403, { 'Content-Type': 'text/plain' });
      res.end('Forbidden');
      return;
    }

    fs.stat(filePath, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';

      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': stats.size
      });

      const stream = fs.createReadStream(filePath);
      stream.pipe(res);
    });
  });
}

/**
 * Helper to perform an HTTP GET request against the local test server.
 */
function request(port, pathname) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path: pathname,
        method: 'GET'
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          const buffer = Buffer.concat(chunks);
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            buffer,
            text: buffer.toString('utf-8')
          });
        });
      }
    );

    req.on('error', reject);
    req.end();
  });
}

test('Deployment: public/_headers exists and configures security and MIME headers', () => {
  const headersPath = path.join(publicDir, '_headers');
  assert.equal(fs.existsSync(headersPath), true, 'public/_headers must exist');

  const content = fs.readFileSync(headersPath, 'utf-8');
  assert.ok(content.length > 50, 'public/_headers must not be empty');

  // Verify Security Headers on /*
  assert.match(content, /X-Content-Type-Options:\s*nosniff/i, 'should enforce nosniff');
  assert.match(content, /X-Frame-Options:\s*DENY/i, 'should enforce DENY frame options');
  assert.match(content, /Referrer-Policy:\s*strict-origin-when-cross-origin/i, 'should enforce Referrer-Policy');
  assert.match(content, /Permissions-Policy:\s*[^;\n]+/i, 'should enforce Permissions-Policy');
  assert.match(content, /Content-Security-Policy:\s*[^;\n]+/i, 'should enforce Content-Security-Policy');

  // Verify CSP specifics
  assert.match(content, /default-src\s+'self'/i, 'CSP should set default-src to self');
  assert.match(content, /script-src\s+'self'/i, 'CSP should set script-src to self');
  assert.match(content, /https:\/\/fonts\.googleapis\.com/i, 'CSP should allow Google Fonts');
  assert.match(content, /https:\/\/fonts\.gstatic\.com/i, 'CSP should allow gstatic');

  // Verify MIME types and Cache-Control
  assert.match(content, /application\/javascript/i, 'should set application/javascript for .js');
  assert.match(content, /application\/pdf/i, 'should set application/pdf for resume');
  assert.match(content, /Cache-Control:[^\n]+max-age/i, 'should define Cache-Control policies');
});

test('Deployment: README.md exists and contains required deployment and command documentation', () => {
  const readmePath = path.join(rootDir, 'README.md');
  assert.equal(fs.existsSync(readmePath), true, 'README.md must exist');

  const readme = fs.readFileSync(readmePath, 'utf-8');
  assert.ok(readme.length > 200, 'README.md must have sufficient content');

  // Verify Cloudflare Pages deployment configuration
  assert.match(readme, /Cloudflare Pages/i, 'must mention Cloudflare Pages');
  assert.match(readme, /Build output directory.*public/i, 'must document public output directory');
  assert.match(readme, /Build command.*None/i, 'must document None/empty build command');

  // Verify local preview commands
  assert.match(readme, /python3 -m http\.server/i, 'must include python preview command');
  assert.match(readme, /npx serve public/i, 'must include npx serve preview command');

  // Verify commands documentation
  const expectedCommands = ['whoami', 'ls', 'cat', 'projects', 'skills', 'experience', 'education', 'contact', 'resume', 'clear', 'help'];
  for (const cmd of expectedCommands) {
    assert.match(readme, new RegExp('`' + cmd + '(\\s+[^`]+)?`'), `must document command \`${cmd}\``);
  }

  // Verify zero runtime dependencies mentioned
  assert.match(readme, /zero.*runtime dependencies/i, 'should document zero runtime dependencies');
});

test('Smoke Test: Local static HTTP server serves all assets with HTTP 200', async () => {
  const server = createStaticServer();

  await new Promise((resolve) => {
    server.listen(0, '127.0.0.1', resolve);
  });

  const address = server.address();
  const port = address.port;

  try {
    // 1. Root / should serve index.html with 200
    const rootRes = await request(port, '/');
    assert.equal(rootRes.statusCode, 200, 'GET / should return 200');
    assert.match(rootRes.headers['content-type'], /text\/html/i, 'GET / should be text/html');
    assert.match(rootRes.text, /<main id="terminal-window"/, 'GET / body should contain terminal window');

    // 2. /index.html should serve with 200
    const indexRes = await request(port, '/index.html');
    assert.equal(indexRes.statusCode, 200, 'GET /index.html should return 200');
    assert.match(indexRes.headers['content-type'], /text\/html/i);
    assert.match(indexRes.text, /<!DOCTYPE html>/i);

    // 3. /style.css should serve with 200
    const cssRes = await request(port, '/style.css');
    assert.equal(cssRes.statusCode, 200, 'GET /style.css should return 200');
    assert.match(cssRes.headers['content-type'], /text\/css/i);
    assert.match(cssRes.text, /#terminal-window|\.terminal-window/);

    // 4. /app.js should serve with 200
    const jsRes = await request(port, '/app.js');
    assert.equal(jsRes.statusCode, 200, 'GET /app.js should return 200');
    assert.match(jsRes.headers['content-type'], /application\/javascript/i);
    assert.match(jsRes.text, /TerminalApp/);

    // 4b. /src/terminal-core.js and /src/data.js should serve with 200 as real files in public
    const coreJsRes = await request(port, '/src/terminal-core.js');
    assert.equal(coreJsRes.statusCode, 200, 'GET /src/terminal-core.js should return 200');
    assert.match(coreJsRes.headers['content-type'], /application\/javascript/i);
    assert.match(coreJsRes.text, /TerminalCore/);

    const dataJsRes = await request(port, '/src/data.js');
    assert.equal(dataJsRes.statusCode, 200, 'GET /src/data.js should return 200');
    assert.match(dataJsRes.headers['content-type'], /application\/javascript/i);
    assert.match(dataJsRes.text, /portfolioData/);

    // 4c. /favicon.svg should serve with 200 and image/svg+xml
    const faviconRes = await request(port, '/favicon.svg');
    assert.equal(faviconRes.statusCode, 200, 'GET /favicon.svg should return 200');
    assert.match(faviconRes.headers['content-type'], /image\/svg\+xml/i);
    assert.match(faviconRes.text, /<svg/i);

    // 5. /assets/resume.pdf should serve with 200 and valid PDF header
    const pdfRes = await request(port, '/assets/resume.pdf');
    assert.equal(pdfRes.statusCode, 200, 'GET /assets/resume.pdf should return 200');
    assert.equal(pdfRes.headers['content-type'], 'application/pdf');
    assert.ok(pdfRes.buffer.length > 1000, 'PDF buffer should be substantial');
    const pdfMagicBytes = pdfRes.buffer.subarray(0, 5).toString('ascii');
    assert.equal(pdfMagicBytes, '%PDF-', 'resume.pdf should start with %PDF-');

    // 6. Non-existent file returns 404
    const notFoundRes = await request(port, '/not-found.xyz');
    assert.equal(notFoundRes.statusCode, 404, 'GET non-existent should return 404');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
