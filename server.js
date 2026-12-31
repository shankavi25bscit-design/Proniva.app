const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const {
  readUsers,
  writeUsers,
  hashPassword,
  verifyPassword,
  signSession,
  verifySession,
  validateRegistration,
  validateLogin,
} = require('./lib/auth');

const PORT = process.env.PORT || 3000;
const ROOT_DIR = __dirname;
const SESSION_COOKIE = 'proniva_session';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    ...extraHeaders,
  });
  res.end(JSON.stringify(payload));
}

function parseCookies(req) {
  const header = req.headers.cookie || '';
  const cookies = {};
  header.split(';').forEach((part) => {
    const idx = part.indexOf('=');
    if (idx > 0) {
      const key = part.slice(0, idx).trim();
      const val = part.slice(idx + 1).trim();
      cookies[key] = decodeURIComponent(val);
    }
  });
  return cookies;
}

function readJsonBody(req, maxBytes = 16 * 1024) {
  return new Promise((resolve, reject) => {
    let body = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      body += chunk.toString('utf8');
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function handleApi(req, res, urlPath) {
  if (req.method === 'POST' && urlPath === '/api/register') {
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }

    const check = validateRegistration(body);
    if (!check.valid) {
      return sendJson(res, 400, { error: 'Please fix the highlighted fields.', fields: check.errors });
    }

    const users = readUsers();
    if (users.some((u) => u.email === check.normalizedEmail)) {
      return sendJson(res, 409, {
        error: 'An account with this email already exists.',
        fields: { email: 'This email is already registered.' },
      });
    }

    const newUser = {
      id: crypto.randomUUID(),
      fullName: check.trimmedName,
      email: check.normalizedEmail,
      passwordHash: hashPassword(body.password),
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    writeUsers(users);

    const token = signSession({ id: newUser.id, email: newUser.email, fullName: newUser.fullName });
    return sendJson(
      res,
      201,
      {
        message: 'Account created successfully.',
        user: { id: newUser.id, fullName: newUser.fullName, email: newUser.email },
      },
      {
        'Set-Cookie': `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400`,
      }
    );
  }

  if (req.method === 'POST' && urlPath === '/api/login') {
    let body;
    try {
      body = await readJsonBody(req);
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }

    const check = validateLogin(body);
    if (!check.valid) {
      return sendJson(res, 400, { error: 'Please enter valid credentials.', fields: check.errors });
    }

    const users = readUsers();
    const user = users.find((u) => u.email === check.normalizedEmail);
    if (!user || !verifyPassword(body.password, user.passwordHash)) {
      return sendJson(res, 401, { error: 'Invalid email or password.' });
    }

    const token = signSession({ id: user.id, email: user.email, fullName: user.fullName });
    return sendJson(
      res,
      200,
      {
        message: 'Signed in successfully.',
        user: { id: user.id, fullName: user.fullName, email: user.email },
      },
      {
        'Set-Cookie': `${SESSION_COOKIE}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400`,
      }
    );
  }

  if (req.method === 'POST' && urlPath === '/api/logout') {
    return sendJson(
      res,
      200,
      { message: 'Signed out.' },
      {
        'Set-Cookie': `${SESSION_COOKIE}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`,
      }
    );
  }

  if (req.method === 'GET' && urlPath === '/api/me') {
    const cookies = parseCookies(req);
    const session = verifySession(cookies[SESSION_COOKIE]);
    if (!session) {
      return sendJson(res, 401, { user: null });
    }
    return sendJson(res, 200, {
      user: { id: session.id, fullName: session.fullName, email: session.email },
    });
  }

  return sendJson(res, 404, { error: 'API route not found.' });
}

const server = http.createServer((req, res) => {
  const urlPath = req.url.split('?')[0];

  if (urlPath.startsWith('/api/')) {
    handleApi(req, res, urlPath).catch(() => {
      sendJson(res, 500, { error: 'Internal server error.' });
    });
    return;
  }

  let filePath = path.join(ROOT_DIR, urlPath === '/' ? 'index.html' : urlPath);

  if (!filePath.startsWith(ROOT_DIR)) {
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

    fs.readFile(filePath, (readErr, data) => {
      if (readErr) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'X-Content-Type-Options': 'nosniff',
        'X-Frame-Options': 'DENY',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
      });
      res.end(data);
    });
  });
});

server.listen(PORT, () => {
  console.log(`Proniva.app running at http://localhost:${PORT}`);
});
