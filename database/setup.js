const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const dbPath = process.env.DATABASE_PATH || path.join(__dirname, 'tickets.db');
const schemaPath = path.join(__dirname, 'schema.sql');
const seedPath = path.join(__dirname, 'seed-data.sql');

function runSqlFile(db, filePath) {
  const sql = fs.readFileSync(filePath, 'utf8');
  db.exec(sql);
}

function setup() {
  const db = new DatabaseSync(dbPath);
  runSqlFile(db, schemaPath);
  runSqlFile(db, seedPath);
  db.close();
  console.log(`Database initialized at ${dbPath}`);
}

setup();
