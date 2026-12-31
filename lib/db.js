const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'proniva.db');
fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });

const db = new DatabaseSync(DB_PATH);

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS lesson_progress (
    user_id TEXT NOT NULL,
    lesson_id TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (user_id, lesson_id)
  );

  CREATE TABLE IF NOT EXISTS quiz_scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT NOT NULL,
    quiz_name TEXT NOT NULL,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    pct INTEGER NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS bookmarks (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    tag TEXT NOT NULL,
    note TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS achievements (
    user_id TEXT NOT NULL,
    badge_id TEXT NOT NULL,
    unlocked_at TEXT NOT NULL,
    PRIMARY KEY (user_id, badge_id)
  );
`);

module.exports = {
  findUserByEmail(email) {
    return db.prepare('SELECT id, full_name AS fullName, email, password_hash AS passwordHash, created_at AS createdAt FROM users WHERE email = ?').get(email);
  },

  createUser(user) {
    db.prepare('INSERT INTO users (id, full_name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)').run(
      user.id, user.fullName, user.email, user.passwordHash, user.createdAt
    );
    return user;
  },

  getProgress(userId) {
    return db.prepare('SELECT lesson_id AS lessonId, completed FROM lesson_progress WHERE user_id = ?').all(userId);
  },

  setProgress(userId, lessonId, completed) {
    db.prepare(`
      INSERT INTO lesson_progress (user_id, lesson_id, completed, updated_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(user_id, lesson_id) DO UPDATE SET completed = excluded.completed, updated_at = excluded.updated_at
    `).run(userId, lessonId, completed ? 1 : 0, new Date().toISOString());
  },

  getScores(userId) {
    return db.prepare('SELECT quiz_name AS title, score, total, pct, created_at AS createdAt FROM quiz_scores WHERE user_id = ? ORDER BY id DESC LIMIT 20').all(userId);
  },

  addScore(userId, quizName, score, total) {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    db.prepare('INSERT INTO quiz_scores (user_id, quiz_name, score, total, pct, created_at) VALUES (?, ?, ?, ?, ?, ?)').run(
      userId, quizName, score, total, pct, new Date().toISOString()
    );
    return { title: quizName, score, total, pct };
  },

  getBookmarks(userId) {
    return db.prepare('SELECT id, title, url, tag, note, created_at AS createdAt FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC').all(userId);
  },

  addBookmark(userId, item) {
    db.prepare('INSERT INTO bookmarks (id, user_id, title, url, tag, note, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(
      item.id, userId, item.title, item.url, item.tag, item.note || '', new Date().toISOString()
    );
    return item;
  },

  deleteBookmark(userId, id) {
    db.prepare('DELETE FROM bookmarks WHERE id = ? AND user_id = ?').run(id, userId);
  },

  getAchievements(userId) {
    return db.prepare('SELECT badge_id AS badgeId, unlocked_at AS unlockedAt FROM achievements WHERE user_id = ?').all(userId);
  },

  unlockAchievement(userId, badgeId) {
    db.prepare('INSERT OR IGNORE INTO achievements (user_id, badge_id, unlocked_at) VALUES (?, ?, ?)').run(
      userId, badgeId, new Date().toISOString()
    );
  },
};
