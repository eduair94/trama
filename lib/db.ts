import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

/**
 * One SQLite file holds everything the site gathers. The web server and the scheduled jobs are separate
 * processes on the same machine: WAL lets one write while the other reads.
 */
const SCHEMA = `
CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY,
  source TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL DEFAULT '',
  published_at TEXT NOT NULL,
  seen_at TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'new' CHECK (state IN ('new', 'off', 'used')),
  note TEXT NOT NULL DEFAULT '',
  story_id INTEGER REFERENCES stories (id)
);
CREATE INDEX IF NOT EXISTS items_state ON items (state, published_at);
CREATE INDEX IF NOT EXISTS items_story ON items (story_id);

CREATE TABLE IF NOT EXISTS stories (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  plain TEXT NOT NULL DEFAULT '[]',
  pro TEXT NOT NULL DEFAULT '[]',
  unknowns TEXT NOT NULL DEFAULT '[]',
  disagreement TEXT NOT NULL DEFAULT '',
  topic TEXT NOT NULL,
  process TEXT,
  weight INTEGER NOT NULL DEFAULT 1,
  sensitive TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'held', 'hidden')),
  hold_reason TEXT NOT NULL DEFAULT '',
  written_from INTEGER NOT NULL DEFAULT 0,
  attempts INTEGER NOT NULL DEFAULT 0,
  happened_on TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  reviewed_at TEXT
);
CREATE INDEX IF NOT EXISTS stories_list ON stories (status, happened_on DESC, id DESC);
CREATE INDEX IF NOT EXISTS stories_process ON stories (process, status);

-- Addresses a story used to have: they redirect to the one it has now.
CREATE TABLE IF NOT EXISTS aliases (
  slug TEXT PRIMARY KEY,
  story_id INTEGER NOT NULL REFERENCES stories (id)
);

CREATE TABLE IF NOT EXISTS claims (
  id INTEGER PRIMARY KEY,
  story_id INTEGER NOT NULL REFERENCES stories (id) ON DELETE CASCADE,
  item_id INTEGER NOT NULL REFERENCES items (id),
  text TEXT NOT NULL,
  quote TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS claims_story ON claims (story_id);

CREATE VIRTUAL TABLE IF NOT EXISTS stories_fts USING fts5 (title, body, tokenize = 'unicode61 remove_diacritics 2');

CREATE TABLE IF NOT EXISTS answers (
  key TEXT PRIMARY KEY,
  purpose TEXT NOT NULL,
  model TEXT NOT NULL,
  answer TEXT NOT NULL,
  input_tokens INTEGER NOT NULL,
  output_tokens INTEGER NOT NULL,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sources (
  id TEXT PRIMARY KEY,
  read_at TEXT,
  ok_at TEXT,
  failures INTEGER NOT NULL DEFAULT 0,
  error TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS subscribers (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  edition TEXT NOT NULL CHECK (edition IN ('general', 'profesional')),
  token TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  confirmed_at TEXT
);

CREATE TABLE IF NOT EXISTS issues (
  id INTEGER PRIMARY KEY,
  day TEXT NOT NULL,
  edition TEXT NOT NULL,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL,
  UNIQUE (day, edition)
);
CREATE TABLE IF NOT EXISTS deliveries (
  issue_id INTEGER NOT NULL REFERENCES issues (id),
  subscriber_id INTEGER NOT NULL REFERENCES subscribers (id) ON DELETE CASCADE,
  sent_at TEXT NOT NULL,
  PRIMARY KEY (issue_id, subscriber_id)
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY,
  kind TEXT NOT NULL,
  about TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  reply_to TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  done_at TEXT
);

-- Readers who signed in. The address they proved to be theirs is the account; here is only what they chose to keep.
CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL,
  seen_at TEXT NOT NULL,
  seen_before TEXT NOT NULL,
  notified_at TEXT
);
CREATE TABLE IF NOT EXISTS sessions (
  digest TEXT PRIMARY KEY,
  account_id INTEGER NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_account ON sessions (account_id);
CREATE TABLE IF NOT EXISTS follows (
  account_id INTEGER NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  kind TEXT NOT NULL,
  key TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (account_id, kind, key)
);
CREATE TABLE IF NOT EXISTS saved (
  account_id INTEGER NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  story_id INTEGER NOT NULL REFERENCES stories (id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  PRIMARY KEY (account_id, story_id)
);
-- Conversations with the assistant, only of who asked for them to be kept here (accounts.keeps_chats).
CREATE TABLE IF NOT EXISTS chats (
  account_id INTEGER NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  title TEXT NOT NULL,
  at INTEGER NOT NULL,
  version INTEGER NOT NULL,
  turns TEXT NOT NULL,
  PRIMARY KEY (account_id, id)
);
-- Copies of conversations with the assistant, of who let us read them: with no account, address or hour (lib/audit.ts).
CREATE TABLE IF NOT EXISTS copies (
  id TEXT PRIMARY KEY,
  day TEXT NOT NULL,
  turns TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  read_at TEXT
);
-- Browsers that asked for notices. They go with the session they were asked in.
CREATE TABLE IF NOT EXISTS devices (
  id INTEGER PRIMARY KEY,
  account_id INTEGER NOT NULL REFERENCES accounts (id) ON DELETE CASCADE,
  session TEXT NOT NULL REFERENCES sessions (digest) ON DELETE CASCADE,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS devices_account ON devices (account_id);
CREATE INDEX IF NOT EXISTS devices_session ON devices (session);

-- How many times something was done in a day, for what has a daily limit. Never by whom.
CREATE TABLE IF NOT EXISTS day_counts (
  name TEXT NOT NULL,
  day TEXT NOT NULL,
  n INTEGER NOT NULL,
  PRIMARY KEY (name, day)
);

-- What the pages of the site say, in pieces with their title: the 'index' job reads them, and lib/passages.ts searches them.
CREATE TABLE IF NOT EXISTS pages_read (
  path TEXT PRIMARY KEY,
  version TEXT NOT NULL,
  title TEXT NOT NULL,
  read_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS passages (
  id INTEGER PRIMARY KEY,
  path TEXT NOT NULL REFERENCES pages_read (path) ON DELETE CASCADE,
  heading TEXT NOT NULL,
  anchor TEXT NOT NULL,
  text TEXT NOT NULL,
  sources TEXT NOT NULL DEFAULT '[]'
);
CREATE INDEX IF NOT EXISTS passages_path ON passages (path, id);
CREATE VIRTUAL TABLE IF NOT EXISTS passages_fts USING fts5 (title, heading, text, tokenize = 'unicode61 remove_diacritics 2');

-- The pages of /temas, as their file says them. The files are the truth: pipeline/articles.ts brings them here.
CREATE TABLE IF NOT EXISTS articles (
  slug TEXT PRIMARY KEY,
  heading TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  published_on TEXT NOT NULL,
  checked_on TEXT NOT NULL,
  doc TEXT NOT NULL,
  loaded_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS articles_list ON articles (category, published_on DESC);
CREATE TABLE IF NOT EXISTS article_images (
  file TEXT PRIMARY KEY,
  sha TEXT NOT NULL,
  width INTEGER NOT NULL,
  height INTEGER NOT NULL,
  bytes BLOB NOT NULL
);
-- Which version of each file was read, and why one was left out.
CREATE TABLE IF NOT EXISTS article_files (
  path TEXT PRIMARY KEY,
  sha TEXT NOT NULL,
  error TEXT NOT NULL DEFAULT ''
);

-- What a person decided about each opinion on Trustpilot (lib/opinions.ts), and the digest of the words it was about.
CREATE TABLE IF NOT EXISTS opinions (
  id TEXT PRIMARY KEY,
  words TEXT NOT NULL,
  shown INTEGER NOT NULL,
  checked_at TEXT NOT NULL
);

-- Notices of work as their source has them (pipeline/jobs.ts). ready: with the text of its page, when the list did not bring it.
CREATE TABLE IF NOT EXISTS job_notices (
  id INTEGER PRIMARY KEY,
  source TEXT NOT NULL,
  url TEXT NOT NULL UNIQUE,
  ref TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  ready INTEGER NOT NULL,
  published_on TEXT NOT NULL,
  seen_at TEXT NOT NULL,
  state TEXT NOT NULL DEFAULT 'new' CHECK (state IN ('new', 'off', 'used', 'held')),
  -- The offer it became, or the one it says again: its source can give that one more time.
  job INTEGER,
  note TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS job_notices_state ON job_notices (state, id);
-- What /trabajo shows. Those an institution sent have no source: they wait until a person approves them.
CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  source TEXT,
  title TEXT NOT NULL,
  employer TEXT NOT NULL,
  summary TEXT NOT NULL,
  professions TEXT NOT NULL,
  departments TEXT NOT NULL,
  kind TEXT NOT NULL,
  url TEXT NOT NULL,
  apply TEXT NOT NULL DEFAULT '',
  reference TEXT NOT NULL DEFAULT '',
  published_on TEXT NOT NULL,
  closes_on TEXT,
  missing_since TEXT,
  contact TEXT NOT NULL DEFAULT '',
  state TEXT NOT NULL CHECK (state IN ('waiting', 'open', 'hidden')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS jobs_open ON jobs (state, closes_on);
-- Who asked to be told of new offers. wants is what was last asked for, and chosen what its owner confirmed by mail.
CREATE TABLE IF NOT EXISTS job_alerts (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  token TEXT NOT NULL UNIQUE,
  wants TEXT NOT NULL,
  chosen TEXT,
  created_at TEXT NOT NULL,
  confirmed_at TEXT,
  mailed_at TEXT
);
CREATE TABLE IF NOT EXISTS job_mails (
  alert_id INTEGER NOT NULL REFERENCES job_alerts (id) ON DELETE CASCADE,
  job_id INTEGER NOT NULL REFERENCES jobs (id) ON DELETE CASCADE,
  sent_at TEXT NOT NULL,
  PRIMARY KEY (alert_id, job_id)
);

-- What the site keeps for itself: the keys that sign its notices, and when it last read the pages of /temas.
CREATE TABLE IF NOT EXISTS settings (
  name TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
`;

/** Columns that came after the first release: a database that already exists gets them when it is opened. */
const LATER_COLUMNS: { table: string; name: string; type: string; fill?: string }[] = [
  { table: 'stories', name: 'treatment', type: 'TEXT' },
  // When the text came, for an item whose list did not bring it: until then nobody could sort it.
  { table: 'items', name: 'text_at', type: 'TEXT' },
  // When readers could first see it: for whoever follows a subject, what came after their last visit is new.
  {
    table: 'stories',
    name: 'published_at',
    type: 'TEXT',
    fill: "UPDATE stories SET published_at = created_at WHERE status IN ('published', 'hidden')",
  },
  // What the reviewer answers to a message, and since when it is on its way: kept before sending, so a cut loses nothing.
  { table: 'messages', name: 'answer', type: "TEXT NOT NULL DEFAULT ''" },
  { table: 'messages', name: 'sending_at', type: 'TEXT' },
  // Whether the conversations with the assistant are kept: 1 yes, 0 no, and nothing until the reader answers.
  { table: 'accounts', name: 'keeps_chats', type: 'INTEGER' },
];

function addLaterColumns(file: DatabaseSync) {
  // The site and the jobs can open the file at the same moment: the second one waits, and finds the column there.
  file.exec('BEGIN IMMEDIATE');
  for (const { table, name, type, fill } of LATER_COLUMNS) {
    const known = file.prepare('SELECT 1 FROM pragma_table_info(?) WHERE name = ?').get(table, name);
    if (known) continue;
    file.exec(`ALTER TABLE ${table} ADD COLUMN ${name} ${type}`);
    if (fill) file.exec(fill);
  }
  file.exec('COMMIT');
}

let open: DatabaseSync | undefined;

export function db() {
  if (open) return open;
  const folder = process.env.TRAMA_DATA || './data';
  if (folder !== ':memory:') mkdirSync(folder, { recursive: true });
  const file = new DatabaseSync(folder === ':memory:' ? folder : join(folder, 'trama.sqlite'));
  try {
    file.exec('PRAGMA busy_timeout = 8000; PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
    file.exec(SCHEMA);
    addLaterColumns(file);
  } catch (error) {
    // Half prepared is not open: the next call starts again.
    file.close();
    throw error;
  }
  open = file;
  return open;
}

type Params = SQLInputValue[];
export const all = <T>(sql: string, ...params: Params) =>
  db()
    .prepare(sql)
    .all(...params) as T[];
export const get = <T>(sql: string, ...params: Params) =>
  db()
    .prepare(sql)
    .get(...params) as T | undefined;
export const run = (sql: string, ...params: Params) =>
  db()
    .prepare(sql)
    .run(...params);

/** All of `work` or none of it. */
export function transaction<T>(work: () => T): T {
  db().exec('BEGIN IMMEDIATE');
  try {
    const result = work();
    db().exec('COMMIT');
    return result;
  } catch (error) {
    db().exec('ROLLBACK');
    throw error;
  }
}

export const now = () => new Date().toISOString();
