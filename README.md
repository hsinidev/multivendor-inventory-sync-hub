# Sync Nexus — Multi-Vendor & Multi-Warehouse Inventory Bridge

<div align="center">

![Application ID](https://img.shields.io/badge/App%20ID-39-green?style=for-the-badge)
![Tauri v2](https://img.shields.io/badge/Tauri-v2.0-orange?style=for-the-badge&logo=tauri)
![Rust Backend](https://img.shields.io/badge/Rust-2021%20Edition-red?style=for-the-badge&logo=rust)
![React 19](https://img.shields.io/badge/React-19.0-blue?style=for-the-badge&logo=react)
![SQLite WAL](https://img.shields.io/badge/SQLite-Embedded%20WAL-003B57?style=for-the-badge&logo=sqlite)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Omnichannel inventory sync engine that bridges Shopify, Amazon FBA, Walmart, and local 3PL warehouses to eliminate overselling and synchronize stock levels in real-time.**

[Live Documentation](https://hsini.dev) • [Architecture Specification](./SPEC.md) • [Report Issue](https://github.com/hsinidev/39-multivendor-inventory-sync-hub/issues)

</div>

---

## ⚡ Overview

**Sync Nexus — Multi-Vendor & Multi-Warehouse Inventory Bridge (`39-multivendor-inventory-sync-hub`)** is an enterprise-grade desktop automation application designed for **Supply Chain, Omnichannel Inventory, Multi-Warehouse Sync & Stockout Guard**. Built with **Tauri v2**, an embedded **Rust backend**, **SQLite Write-Ahead Logging (`WAL`) local storage**, and a **React 19 + Tailwind CSS** frontend, this workstation operates completely offline with zero external server dependencies, providing sub-millisecond local latency, data privacy, and built-in multi-model AI orchestration (Google Gemini, OpenAI ChatGPT, and local Ollama).

---

## 🎨 Visual Identity & Design System

- **Theme**: Sync Nexus (Warehouse Cube & Bidirectional Stock Bridge)
- **Base Canvas (`bg-base`)**: `#05070a` — Deep dark desktop background.
- **Surface Elevation (`surface`)**: `#0a1017` — High-contrast container cards.
- **Primary Accent (`accent`)**: `#0284c7` — Focus indicators, active status badges, and telemetry sparklines.
- **Typography**: `Plus Jakarta Sans` & `Inter` for crisp UI controls, paired with `JetBrains Mono` for telemetry values, currency, and IDs.

---

## 🌟 Key Capabilities & Feature Highlights

- 🔄 Sub-Second Stock Synchronization: Instant propagation of inventory updates across 4+ connected e-commerce channels.
- ⚠️ Buffer Stock Safety Rules: Dynamic safety stock calculation preventing overselling during holiday peak traffic.
- 🏭 Multi-Warehouse Routing: Intelligently allocates orders to the closest fulfillment facility to reduce shipping costs.
- 📦 Reorder Point Velocity Tracker: Calculates days-of-inventory-remaining and triggers supplier purchase orders.
- 📦 Native Offline Desktop Host: High-speed SQLite cache ensuring 100% operation even during internet flickers.

---

## 🏗️ Architecture & Data Flow

```mermaid
graph TD
    A["User Interaction / External Webhooks"] --> B["Tauri v2 Native Rust Core"]
    B --> C["Embedded SQLite WAL Database"]
    C --> D["Fast Query Engine & State Cache"]
    D --> E["Tauri IPC Command Channel"]
    E --> F["React 19 High-Density Operations Canvas"]
    F --> G["Universal Multi-Model AI Engine (Gemini / OpenAI / Ollama)"]
    G --> H["Automated Local Action Execution & Export"]
```

---

## 🗄️ Embedded Database Schema (`rusqlite`)

The application persists all state in a local SQLite database utilizing Write-Ahead Logging (`WAL`) mode for concurrent reads and sub-millisecond transactions:

| Table Name | Description |
| :--- | :--- |
| `inventory_skus` | Master SKU, barcode, title, total on-hand quantity, allocated stock, and available stock |
| `warehouse_locations` | Warehouse names, fulfillment types (Local 3PL, FBA, Dropship), and address data |
| `channel_mappings` | Sales channels (Shopify, Amazon, eBay), external listing IDs, and synced stock counts |
| `stock_movement_logs` | Quantity deltas, adjustment reasons, order reference numbers, and timestamps |

---

## 🔌 Tauri v2 Native IPC Command Interface

| Command | Purpose |
| :--- | :--- |
| `fetch_inventory_hub_data` | Loads unified inventory dashboard, stockout risks, and channel statuses |
| `broadcast_inventory_sync` | Pushes real-time stock levels to all active sales channels |
| `adjust_warehouse_stock` | Updates physical inventory counts and logs audit delta |

---

## 📦 Dual-Distribution Directory Structure

```text
apps/39-multivendor-inventory-sync-hub/dist/
├── desktop/
│   └── 39-multivendor-inventory-sync-hub.exe      # Standalone Portable Windows Binary (Embedded SQLite + UI Assets)
└── web/
    ├── index.html          # Minified SPA Web Production Entrypoint
    └── assets/             # Optimized CSS & JavaScript Chunks
```

---

## 🚀 Getting Started & Local Development

### Prerequisites
1. **Node.js & pnpm**: Node.js `v20+` and pnpm `v9+` (`npm install -g pnpm`)
2. **Rust Toolchain**: `rustup default stable-x86_64-pc-windows-msvc`
3. **C++ Build Tools**: Visual Studio 2022 C++ Build Tools (MSVC v143)
4. **WebView2 Runtime**: Installed natively on Windows 10/11

### 1. Launch in Development Mode
```bash
# From the repository root
pnpm --filter @apps/39-multivendor-inventory-sync-hub dev

# Or launch with Tauri native desktop window
pnpm --filter @apps/39-multivendor-inventory-sync-hub tauri dev
```

### 2. Build Web Distribution (VPS / Cloud Hosting)
```bash
pnpm --filter @apps/39-multivendor-inventory-sync-hub build
# Output will be located in apps/39-multivendor-inventory-sync-hub/dist/web/
```

### 3. Build Standalone Portable Desktop Executable
```bash
pnpm --filter @apps/39-multivendor-inventory-sync-hub exec tauri build --no-bundle
# Output standalone executable will be located in apps/39-multivendor-inventory-sync-hub/dist/desktop/39-multivendor-inventory-sync-hub.exe
```

---

## 🧠 Universal Multi-Model AI Engine

This application incorporates an in-app Multi-Model AI Engine allowing users to choose their preferred provider or run completely offline without an API key:

1. **Google Gemini**: High-speed cloud reasoning via `gemini-1.5-flash` or `gemini-1.5-pro`.
2. **OpenAI ChatGPT**: Flagship cloud reasoning via `gpt-4o-mini` or `gpt-4o`.
3. **Local Ollama (100% Offline & Private)**: Local LLM inference via `http://localhost:11434` (`llama3.2`, `deepseek-r1`, `mistral`, `qwen2.5`) for zero-token cost and complete privacy.

---

## 🛡️ License & Author

- **Author**: HSINI MOHAMED (<contact@hsini.dev>)
- **Repository**: [https://github.com/hsinidev/39-multivendor-inventory-sync-hub](https://github.com/hsinidev/39-multivendor-inventory-sync-hub)
- **License**: MIT License — Free for commercial and private use.
