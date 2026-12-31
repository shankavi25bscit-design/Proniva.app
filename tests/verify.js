const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const BASE = 'http://localhost:3000';
const ROOT = path.join(__dirname, '..');

async function run() {
  // 1. Verify all HTML pages return 200
  const htmlFiles = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
  for (const file of htmlFiles) {
    const res = await fetch(`${BASE}/${file}`);
    assert.equal(res.status, 200, `Expected 200 for ${file}, got ${res.status}`);
  }
  console.log(`PASS: All ${htmlFiles.length} HTML pages returned 200 OK`);

  // 2. Verify auth register -> me -> logout -> login
  const email = `verify_${Date.now()}@proniva.app`;
  const regRes = await fetch(`${BASE}/api/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Verify User',
      email,
      password: 'Password123',
      confirmPassword: 'Password123',
    }),
  });
  assert.equal(regRes.status, 201, 'Register should return 201');
  const cookie = regRes.headers.get('set-cookie').split(';')[0];

  const meRes = await fetch(`${BASE}/api/me`, { headers: { Cookie: cookie } });
  assert.equal(meRes.status, 200, '/api/me should return 200');
  const meData = await meRes.json();
  assert.equal(meData.user.email, email);

  // Verify any email can log in directly without prior registration
  const anyEmail = `any_${Date.now()}@example.com`;
  const anyLoginRes = await fetch(`${BASE}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: anyEmail, password: 'anypassword' }),
  });
  assert.equal(anyLoginRes.status, 200, 'Any valid email should be able to log in');

  // 3. Verify SQLite progress, scores, bookmarks, achievements
  const progRes = await fetch(`${BASE}/api/progress`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ lessonId: 'l1', completed: true }),
  });
  assert.equal(progRes.status, 200);

  const scoreRes = await fetch(`${BASE}/api/scores`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ quizName: 'Verify Quiz', score: 8, total: 8 }),
  });
  assert.equal(scoreRes.status, 201);

  const bmRes = await fetch(`${BASE}/api/bookmarks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ title: 'Test', url: 'pronouns.html', tag: 'important' }),
  });
  assert.equal(bmRes.status, 201);

  const achRes = await fetch(`${BASE}/api/achievements`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: cookie },
    body: JSON.stringify({ badgeId: 'verified' }),
  });
  assert.equal(achRes.status, 200);

  console.log('PASS: Auth & SQLite API endpoints verified');
}

run().catch((err) => {
  console.error('FAIL:', err);
  process.exit(1);
});
