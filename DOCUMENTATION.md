# Comprehensive User Guide & Technical Manual: Multivendor Inventory Sync Hub (`Violet Omnichannel Mesh`)

Welcome to the comprehensive documentation manual for **Violet Omnichannel Mesh** (Real-Time Distributed Stock Allocation, Sub-Second Overselling Prevention, Multi-Warehouse Routing, and Multi-Channel Marketplace Sync Workstation).

---

## 1. Executive Overview & Problem Solved

Multi-channel e-commerce brands selling across Shopify, Amazon, eBay, TikTok Shop, and brick-and-mortar POS experience overselling when stock updates lag. When a sudden flash sale occurs on one platform, inventory isn't deducted fast enough across other channels, causing unfulfillable orders and penalty strikes from marketplaces.

**Violet Omnichannel Mesh** guarantees zero overselling with:
1. **Sub-Second Multi-Channel Stock Broadcast**: Propagates stock deductions across Shopify, Amazon, and POS in under 500ms.
2. **Buffer Threshold & Safety Stock Governors**: Holds dynamic reserve buffers for high-velocity SKUs to protect against simultaneous checkout collisions.
3. **Multi-Warehouse Proximity Routing**: Allocates order fulfillment to the closest warehouse with available stock to minimize transit times.
4. **Local SQLite WAL Transaction Engine**: Guarantees ACID-compliant inventory updates with full reconciliation audit logs.

---

## 2. System Architecture & Inventory Flow

```mermaid
graph TD
    A["Inbound Order Event (Shopify / Amazon / POS)"] --> B["Stock Allocation & Safety Buffer Engine"]
    B --> C["Multi-Warehouse Proximity Optimizer"]
    C --> D["ACID-Compliant Master Inventory Ledger (SQLite WAL)"]
    D --> E["Parallel Channel Stock Broadcaster (Under 500ms)"]
    E --> F["Marketplaces (Amazon, Shopify, TikTok Shop, eBay)"]
    D --> G["React 19 Tri-Zone Inventory Mesh Cockpit"]
```

---

## 3. Tri-Zone UI Command Center Breakdown

```
+------------------------------------------------------------------------------------------------+
|  VIOLET OMNICHANNEL MESH v2.0  [🟢 6 Channels Synced] [⚡ Sync Lag: 180ms] [📦 Total SKUs: 4,800]|
+----------------------+---------------------------------------+---------------------------------+
|  ZONE 1: CHANNELS    |  ZONE 2: SKU STOCK LEDGER & ALLOCATION|  ZONE 3: WAREHOUSE ROUTING & LOG|
|                      |                                       |                                 |
|  🌐 [Connected Sales]|  SKU: `SKU-WIRELESS-EARBUDS-V2`       |  [Multi-Warehouse Stock Levels] |
|  • Shopify (Main)    |  Total Available: 342 Units           |  • Warehouse East (NJ): 180 pcs |
|  • Amazon FBM        |  Safety Buffer: 20 Units              |  • Warehouse West (CA): 142 pcs |
|  • TikTok Shop       |  Broadcasted Stock: 322 Units         |  • Retail Store POS:    20 pcs  |
|  • Square POS (Retail|                                       |                                 |
|                      |  Live Channel Stock Status:           |  [Live Stock Sync Event Log]:   |
|  ⚠️ [Stock Alerts]   |  • Shopify:    322 [IN SYNC ✅]       |  14:02:10 - Sold on TikTok (x2) |
|  • Low Stock: 14 SKUs|  • Amazon:     322 [IN SYNC ✅]       |  14:02:10 - Deducted Master (-2)|
|  • Out of Stock: 2   |  • TikTok:     322 [IN SYNC ✅]       |  14:02:11 - Pushed to Shopify   |
|                      |                                       |                                 |
|  [⚡ Run Force Sync] |  [ View Multi-Location Geo Map ]      |  [ ⚡ Trigger Emergency Buffer ]|
+----------------------+---------------------------------------+---------------------------------+
```

---

## 4. Database Schema & Data Models

```sql
CREATE TABLE IF NOT EXISTS inventory_items (
    id TEXT PRIMARY KEY,
    sku TEXT NOT NULL UNIQUE,
    product_name TEXT NOT NULL,
    total_physical_stock INTEGER NOT NULL,
    safety_buffer INTEGER NOT NULL DEFAULT 10,
    allocated_stock INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS channel_sync_status (
    id TEXT PRIMARY KEY,
    sku_id TEXT NOT NULL REFERENCES inventory_items(id) ON DELETE CASCADE,
    channel_name TEXT NOT NULL, -- 'shopify', 'amazon', 'tiktok', 'square'
    last_synced_stock INTEGER NOT NULL,
    sync_latency_ms INTEGER NOT NULL,
    last_sync_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 5. Tauri Native IPC Command API

| Command | Request Payload | Return Type |
| :--- | :--- | :--- |
| `get_inventory_overview`| `{}` | `InventoryOverviewPayload`|
| `adjust_sku_stock` | `{ sku: String, delta: i32, reason: String }` | `StockAdjustReport` |
| `sync_channel_inventory`| `{ channel: String }` | `ChannelSyncSummary` |
