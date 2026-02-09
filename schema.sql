DROP TABLE IF EXISTS users;
CREATE TABLE users (
    id TEXT PRIMARY KEY,
    nickname TEXT,
    avatar TEXT,
    created_at INTEGER DEFAULT (strftime('%s', 'now'))
);

DROP TABLE IF EXISTS scores;
CREATE TABLE scores (
    user_id TEXT PRIMARY KEY,
    nickname TEXT,
    total_score INTEGER DEFAULT 0,
    updated_at INTEGER DEFAULT (strftime('%s', 'now'))
);