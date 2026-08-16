# Multi-Channel Inventory Synchronizer & Buffer Hub (`39-multivendor-inventory-sync-hub`)

**Application ID**: `39`  
**Domain**: Supply Chain Management, Omnichannel Inventory Synchronization & Oversell Prevention  
**Architecture**: Tauri v2 (Rust Backend + Native Windows WebView2) + React 19 (TypeScript + Tailwind CSS)

---

## 🎨 1. Unique Visual Identity & Design System

### Theme: "Cobalt Warehouse (Multi-Channel Stock Matrix)"
Designed to feel like a high-reliability supply chain control tower for e-commerce brands, featuring deep cobalt and bright signal cyan highlights, multi-channel stock balancing tables, and instant out-of-stock emergency broadcast switches.

- **Primary Color Palette**:
  - `bg-base`: `#04060c` (Deep Warehouse Void)
  - `surface-warehouse`: `#0a0f1c` (Dark Supply Chain Canvas)
  - `surface-card`: `#111a2f` (Elevated Inventory & Channel Card)
  - `accent-cobalt`: `#2563eb` (Primary Supply Chain Blue)
  - `accent-cyan`: `#06b6d4` (Real-Time Stock Pulse Signal)
  - `accent-emerald`: `#10b981` (Balanced / In-Stock State Green)
  - `accent-rose`: `#ef4444` (Critical Low Stock / Oversell Risk Red)
  - `border-cobalt`: `#1c2b4d` (Subtle 1px Grid Border)
  - `text-primary`: `#f8fafc` (Pure White)
  - `text-secondary`: `#94a3b8` (Muted Steel Gray)

- **Typography & Font System**:
  - Primary UI Font: `Plus Jakarta Sans`, `Inter`, sans-serif
  - Monospace Stock Font: `JetBrains Mono` (for available stock units `142 units`, buffer thresholds `Buffer: 5`, and SKU codes `SKU-DRONE-4K`)
  - Channel Badges: Brand color pills (Amazon Orange, Shopify Green, eBay Blue, TikTok Black)

- **Window Layout & Structure (Omnichannel Stock Deck)**:
  - **Zone 1 (Top Global Stock & Sync Health Ribbon - 72px fixed)**:
    - Omnichannel Channels Connected: `● Amazon FBA (US)`, `● Shopify Direct`, `● eBay Global`, `● TikTok Shop`.
    - Inventory Health: Total Tracked SKUs (`1,240`), Harmonized Stock Units (`48,500`), Active Stock Diffs (`0`), Oversell Incidents Blocked (`14`).
    - Quick Action: `⚡ Force Omnichannel Sync Now`, `🛡️ Set Global Safety Buffers`.
  - **Zone 2 (Left Unified SKU Matrix - 500px fixed)**:
    - Master SKU Rows: Thumbnail, Master SKU, Title, Physical Warehouse Available (`120`), Safety Stock Buffer (`5`), Channel Allocations (Shopify: `45`, Amazon: `60`, eBay: `10`), and Sync Status Pill (`🟢 In-Sync`).
  - **Zone 3 (Right Stock Allocator & Low-Stock Risk Radar - Fluid Flex-1)**:
    - Dynamic Channel Allocation Balancer: Interactive sliders to adjust stock split percentages across channels.
    - Low-Stock Early Warning: Flags items projected to run out of stock in under 7 days based on 30-day sales velocity.
    - 1-Click Action Hub: `Pause Channel Listing`, `Trigger Restock PO to Supplier`, `Export Stock Audit CSV`.

---

## 💼 2. Business Problem & Solution Architecture

### Business Problem
Selling on multiple marketplaces (Shopify, Amazon, eBay, TikTok Shop) creates frequent overselling crises. When an item sells out on Amazon while still listed on Shopify, customers buy out-of-stock items, leading to canceled orders, angry reviews, and severe marketplace penalties.

### Operational Solution
A native desktop inventory hub that acts as the single source of truth, synchronizes stock levels across all sales channels in real-time in Rust (`< 800ms`), applies configurable safety stock buffers (e.g. reserving 5 units to prevent double-selling), and automatically zeroes out out-of-stock listings across all platforms simultaneously.

```mermaid
graph TD
    A["Order Received on Shopify / Amazon"] --> B["Rust Inventory Lock & CDC Engine"]
    B --> C["Deduct Physical Stock in Local SQLite"]
    C --> D["Calculate Available Units - Safety Buffer"]
    D --> E["Rust Concurrent Channel Broadcaster (Tokio)"]
    E -->|"Update Stock (45 Units)"| F["Shopify Inventory API"]
    E -->|"Update Stock (45 Units)"| G["Amazon SP-API"]
    E -->|"Update Stock (45 Units)"| H["eBay Inventory API"]
    F & G & H --> I["React 19 Cobalt Warehouse Dashboard"]
```

---

## 🗄️ 3. Embedded Database Schema (`rusqlite`)

```sql
-- Local Embedded Database Schema: inventory_sync.db
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS master_products (
    id TEXT PRIMARY KEY,                       -- UUID v4
    sku TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    physical_stock INTEGER NOT NULL DEFAULT 0,
    safety_buffer INTEGER NOT NULL DEFAULT 5,
    reorder_point INTEGER NOT NULL DEFAULT 20,
    unit_cost REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS marketplace_channels (
    id TEXT PRIMARY KEY,                       -- UUID v4
    channel_name TEXT CHECK(channel_name IN ('shopify', 'amazon', 'ebay', 'tiktok_shop')) NOT NULL,
    account_label TEXT NOT NULL,
    encrypted_credentials TEXT NOT NULL,       -- Encrypted via Windows DPAPI
    is_active INTEGER DEFAULT 1,
    last_synced_at DATETIME
);

CREATE TABLE IF NOT EXISTS channel_stock_allocations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT NOT NULL REFERENCES master_products(id) ON DELETE CASCADE,
    channel_id TEXT NOT NULL REFERENCES marketplace_channels(id) ON DELETE CASCADE,
    channel_item_id TEXT NOT NULL,             -- Listing ID on marketplace
    allocated_stock INTEGER NOT NULL DEFAULT 0,
    last_sync_status TEXT CHECK(last_sync_status IN ('synced', 'syncing', 'failed')) DEFAULT 'synced',
    UNIQUE(product_id, channel_id)
);

CREATE TABLE IF NOT EXISTS stock_change_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id TEXT NOT NULL REFERENCES master_products(id) ON DELETE CASCADE,
    event_source TEXT NOT NULL,                -- e.g. "Shopify_Order_1042", "Manual_Restock"
    quantity_delta INTEGER NOT NULL,
    resulting_stock INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_stock_sku ON master_products(sku);
```

---

## 🔌 4. Tauri v2 IPC Command Interface

### Rust Backend Commands (`src-tauri/src/commands.rs`)
```rust
use serde::{Deserialize, Serialize};
use tauri::command;

#[derive(Debug, Serialize, Deserialize)]
pub struct InventoryRowDTO {
    pub id: String,
    pub sku: String,
    pub title: String,
    pub physical_stock: i32,
    pub safety_buffer: i32,
    pub available_to_sell: i32,
    pub channel_allocations: std::collections::HashMap<String, i32>,
    pub is_low_stock: bool,
}

#[command]
pub async fn get_all_inventory() -> Result<Vec<InventoryRowDTO>, String> {
    // Queries SQLite returning master product catalog with channel allocations
    Ok(vec![])
}

#[command]
pub async fn update_master_stock(sku: String, new_physical_stock: i32) -> Result<bool, String> {
    // Updates SQLite and triggers concurrent broadcast to all connected channels in Rust
    Ok(true)
}
```

### TypeScript Client Bridge (`src/types/ipc.ts`)
```typescript
export interface InventoryRow {
  id: string;
  sku: string;
  title: string;
  physical_stock: number;
  safety_buffer: number;
  available_to_sell: number;
  channel_allocations: Record<string, number>;
  is_low_stock: boolean;
}
```

---

## 🌐 5. External APIs, Marketplace Gateways & Rate Limits

| Marketplace | Protocol | Endpoint | Auth Mechanism |
| :--- | :--- | :--- | :--- |
| **Shopify Inventory Levels** | HTTPS REST | `POST /admin/api/2024-04/inventory_levels/set.json` | `X-Shopify-Access-Token` |
| **Amazon SP-API (FBA/FBM)** | HTTPS REST | `PATCH /fba/inventory/v1/summaries` | AWS Signature v4 + LWA Token |
| **eBay Inventory API** | HTTPS REST | `PUT /sell/inventory/v1/inventory_item/{sku}` | OAuth2 User Token |
| **TikTok Shop API** | HTTPS REST | `POST /api/products/stocks` | App Secret HMAC SHA-256 |

---

## 📚 6. Documentation, GitHub References & Realistic Mock Data

### Official Documentation
- [Shopify Inventory Level API](https://shopify.dev/docs/api/admin-rest/2024-04/resources/inventorylevel) - *Adjusting inventory levels*
- [Amazon SP-API Inventory Guide](https://developer-docs.amazon.com/sp-api/docs/fba-inventory-api-v1-reference) - *FBA/FBM stock synchronization*
- [eBay Sell Inventory API Reference](https://developer.ebay.com/api-docs/sell/inventory/resources/inventory_item/methods/createOrReplaceInventoryItem) - *Managing inventory items*

### Reference GitHub Repositories
- [Shopify/shopify-api-node](https://github.com/Shopify/shopify-api-node) - *Shopify SDK*
- [amzn/selling-partner-api-models](https://github.com/amzn/selling-partner-api-models) - *Amazon SP-API models*

### Realistic Inventory Synchronization Mock Payload (`test_data/inventory_sync.json`)
```json
{
  "sku": "SKU-DRONE-4K-PRO",
  "title": "Professional 4K Camera Drone (Fly More Combo)",
  "physical_warehouse_stock": 120,
  "safety_stock_buffer": 5,
  "net_available_for_sale": 115,
  "channel_broadcast_status": {
    "shopify": { "pushed_units": 115, "status": "200 OK", "latency_ms": 142 },
    "amazon_sp_api": { "pushed_units": 115, "status": "200 OK", "latency_ms": 280 },
    "ebay": { "pushed_units": 115, "status": "200 OK", "latency_ms": 190 }
  },
  "oversell_protection": "Active (Zero discrepancies across 3 sales channels)"
}
```

---

## 🚀 7. Core Features Checklist & Step-by-Step Milestones

- [ ] **Phase 1: Multi-Channel Inventory Connector in Rust**:
  - Connect to Shopify, Amazon SP-API, eBay, and TikTok Shop APIs.
  - Implement token refresh handlers and rate-limit backoff queues.
- [ ] **Phase 2: Atomic Master Inventory Ledger**:
  - Store physical stock counts and enforce atomic transactions during order deductions.
  - Calculate net available stock by subtracting safety buffers.
- [ ] **Phase 3: Cobalt Warehouse React 19 Frontend**:
  - Build real-time stock balancing matrix with live channel status pills.
  - Design low-stock alert drawer with 1-click supplier reorder generators.
- [ ] **Phase 4: High-Speed Concurrent Stock Broadcaster**:
  - Broadcast stock updates to all marketplaces in parallel using Tokio tasks in `< 800 ms`.
- [ ] **Phase 5: Emergency Stock Killswitch**:
  - Provide 1-click master killswitch to zero out listings across all platforms during warehouse stockouts.
- [ ] **Phase 6: Historical Stock Velocity & Audit Log**:
  - Track stock movement history with complete source attribution.

---

- [ ] **Phase 7: Universal AI Assistant & Hybrid Model Selector (Gemini / ChatGPT / Local Ollama)**:
  - Add in-app API key configuration drawer with secure local encrypted storage for Google Gemini (`GEMINI_API_KEY`) and OpenAI ChatGPT (`OPENAI_API_KEY`).
  - Provide zero-token offline local Ollama integration (`http://localhost:11434` e.g. `llama3.2`, `deepseek-r1`, `mistral`) for privacy-sensitive users without API keys.
  - Implement interactive AI copilot assistant panel providing domain-specific intelligence and automated suggestions.
- [ ] **Phase 8: Dual-Distribution Packaging (`web-dist` & `desktop-dist`)**:
  - Compile optimized `web-dist/` production bundle ready for VPS domain hosting behind Nginx / Cloudflare.
  - Package standalone portable `desktop-dist/windows/*.exe` single-file executable for instant distribution to clients with zero installer friction.
  - Generate `desktop-dist/macos/*.dmg` universal binary bundle for macOS users.

---

## 🛡️ 8. Performance Budget & Validation Protocol
- **Sync Broadcast Latency**: Inventory updated across all 3 marketplaces in `< 800 ms`.
- **Memory Footprint**: `< 50 MB` RAM in active sync mode.
- **Oversell Guarantee**: 0 oversell events allowed; safety buffer prevents concurrent checkout collisions.

---

## 🧠 9. Universal AI Engine & Hybrid Model Fallback Matrix

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

### 1. Supported AI Providers & Models
- **Google Gemini**:
  - Models: `gemini-1.5-flash` (Default ultra-fast), `gemini-1.5-pro` (Deep reasoning).
  - Auth: In-app API key input box (`AI Settings > Gemini API Key`) stored securely via local platform encryption.
- **OpenAI ChatGPT**:
  - Models: `gpt-4o-mini` (Cost-effective fast reasoning), `gpt-4o` (Flagship multimodal).
  - Auth: In-app API key input box (`AI Settings > OpenAI API Key`).
- **Local Ollama (100% Offline & Private)**:
  - Models: `llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`.
  - Endpoint: Configurable local URL (Default: `http://localhost:11434`).
  - Ideal for: Enterprise air-gapped security, zero-token cost, and private local data processing.

### 2. In-App AI Assistant & Settings Drawer
- **Model Selector Dropdown**: Switch between Gemini, OpenAI, and Ollama with 1 click.
- **Connection Health Check**: Live latency ping button testing the active API key or Ollama socket.
- **Domain AI Copilot Drawer**: Interactive side panel providing real-time recommendations, syntax checks, and automated task execution.

---

## 📦 10. Dual-Distribution Build & Packaging Protocol

To support both cloud VPS deployments and zero-install desktop distribution, the build pipeline outputs two distinct distribution artifacts:

### 1. Web Distribution (`dist/web-dist/`)
- **Target**: Cloud VPS / Dedicated Server / Shared Hosting via Custom Domain.
- **Artifacts**: Minified SPA production bundle (`index.html`, optimized JS/CSS chunks, static assets) + pre-configured `nginx-vps.conf` reverse proxy template.
- **Build Command**: `pnpm run build:web-dist`
- **Deployment**: Upload `dist/web-dist/39-multivendor-inventory-sync-hub/` to `/var/www/html/` or configure Nginx/Caddy with SSL.

### 2. Desktop Distribution (`dist/desktop-dist/`)
- **Target**: Standalone desktop executables for Windows and macOS users.
- **Artifacts**:
  - **Windows**: Single portable GUI executable (`39-multivendor-inventory-sync-hub.exe`) with embedded SQLite, native WebView2 bindings, and zero installer prerequisites.
  - **macOS**: Universal `.dmg` and `.app` bundles compatible with Apple Silicon (M1/M2/M3/M4) and Intel processors.
- **Build Command**: `pnpm run build:desktop-dist`
- **Distribution**: Share the single `.exe` or `.dmg` file directly with end-users for immediate double-click execution.
