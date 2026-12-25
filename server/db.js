const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const dbDir = path.join(__dirname, 'db');
fs.mkdirSync(dbDir, { recursive: true });

const dbPath = path.join(dbDir, 'msn_system.db');
const schemaPath = path.join(dbDir, 'schema.sql');

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

const schemaSql = fs.readFileSync(schemaPath, 'utf8');
db.exec(schemaSql);

module.exports = db;
