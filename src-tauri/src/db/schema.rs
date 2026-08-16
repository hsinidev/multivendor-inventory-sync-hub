pub const CREATE_SCHEMA_SQL: &str = r#"
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS master_products (
    id TEXT PRIMARY KEY,
    sku TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    physical_stock INTEGER NOT NULL DEFAULT 0,
    safety_buffer INTEGER NOT NULL DEFAULT 5,
    reorder_point INTEGER NOT NULL DEFAULT 20,
    unit_cost REAL NOT NULL,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS marketplace_channels (
    id TEXT PRIMARY KEY,
    channel_name TEXT CHECK(channel_name IN ('shopify', 'amazon', 'ebay', 'tiktok_shop')) NOT NULL,
    account_label TEXT NOT NULL,
    is_active INTEGER DEFAULT 1,
    last_synced_at DATETIME
);

CREATE TABLE IF NOT EXISTS channel_stock_allocations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT NOT NULL REFERENCES master_products(id) ON DELETE CASCADE,
    channel_id TEXT NOT NULL REFERENCES marketplace_channels(id) ON DELETE CASCADE,
    allocated_stock INTEGER NOT NULL DEFAULT 0,
    last_sync_status TEXT CHECK(last_sync_status IN ('synced', 'syncing', 'failed')) DEFAULT 'synced',
    UNIQUE(product_id, channel_id)
);

CREATE INDEX IF NOT EXISTS idx_stock_sku ON master_products(sku);
"#;
