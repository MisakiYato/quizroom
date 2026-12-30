import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
fs.mkdirSync("data",{recursive:true});
export const db=new Database(path.resolve("data/quizroom.sqlite"));
db.pragma("journal_mode=WAL"); db.pragma("foreign_keys=ON");
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,password_hash TEXT NOT NULL,role TEXT NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS quizzes(id INTEGER PRIMARY KEY,owner_id INTEGER NOT NULL REFERENCES users(id),title TEXT NOT NULL,description TEXT DEFAULT '',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS questions(id INTEGER PRIMARY KEY,quiz_id INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,position INTEGER NOT NULL,text TEXT NOT NULL,image_url TEXT DEFAULT '',options TEXT NOT NULL,correct_indices TEXT NOT NULL,time_limit INTEGER NOT NULL DEFAULT 20,points INTEGER NOT NULL DEFAULT 100);
CREATE TABLE IF NOT EXISTS results(id INTEGER PRIMARY KEY,quiz_id INTEGER NOT NULL REFERENCES quizzes(id),user_id INTEGER,participant_name TEXT NOT NULL,score INTEGER NOT NULL,total_questions INTEGER NOT NULL,created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE INDEX IF NOT EXISTS idx_questions_quiz ON questions(quiz_id,position);
`);
