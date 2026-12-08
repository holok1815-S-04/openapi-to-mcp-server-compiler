# OpenAPI 3.0 to Model Context Protocol (MCP) Server Compiler

[![Live Interactive Compiler Demo](https://img.shields.io/badge/Live_Demo-Try_in_Browser-38bdf8?style=for-the-badge)](https://holok1815-s-04.github.io/engineering-demos/#mcp)
[![Get Full Production Kit on Gumroad](https://img.shields.io/badge/Gumroad-Get_Full_Production_Kit_($24)-ff90e8?style=for-the-badge)](https://holok1815-s-04.github.io/engineering-demos/#mcp)

Turn any **OpenAPI 3.0 / Swagger REST specification** into a zero-dependency, production-ready **Model Context Protocol (`2025-06-18` JSON-RPC 2.0) Server** for **Claude Desktop, Cursor, Windsurf, Gemini CLI, and Google Antigravity** in seconds.

> 🎁 **Early-Bird Launch Offer**: Get the **Full Production Node/TS Compiler Kit** on Gumroad (**[https://holok.gumroad.com/l/eakxjv](https://holok.gumroad.com/l/eakxjv)**) and enter code **`LAUNCH30`** at checkout for **30% OFF** (limited to the first 10 engineering teams).

---

## ⚡ Try It Instantly in Your Browser

- **Interactive Browser Compiler**: **[https://holok1815-s-04.github.io/engineering-demos/#mcp](https://holok1815-s-04.github.io/engineering-demos/#mcp)**
- **Full Commercial Production Kit (`.zip`)**: **[https://holok.gumroad.com/l/eakxjv](https://holok.gumroad.com/l/eakxjv)**

---

## 🏗️ Architecture

```mermaid
flowchart LR
  A["OpenAPI 3.0 / Swagger JSON"] --> B["Schema & Route Compiler"]
  B --> C["MCP Tool Definitions (inputSchema)"]
  B --> D["Standalone JSON-RPC 2.0 Server (.mjs)"]
  D --> E["Claude / Cursor / Gemini / Antigravity"]
  D --> F["Upstream REST API (Bearer / Env Auth)"]
```

---

## 📦 Community Starter vs. Pro Commercial Kit

| Capability | Community Starter (This Repo) | Pro Production Kit ([Gumroad](https://holok.gumroad.com/l/eakxjv)) |
| :--- | :---: | :---: |
| OpenAPI 3.0 path & parameter inspector | ✅ | ✅ |
| MCP `inputSchema` preview CLI (`npm run demo`) | ✅ | ✅ |
| **Standalone `.mjs` JSON-RPC 2.0 stdio MCP Server Generator** | — | ✅ |
| **`POST`/`PUT`/`PATCH` JSON `requestBody` schema flattening & routing** | — | ✅ |
| **URL-encoded path parameter binding + dynamic query string builder** | — | ✅ |
| **Bearer token & environment-based upstream auth + timeout protection** | — | ✅ |
| **Full `node:test` protocol test harness (`initialize`, `tools/list`, `tools/call`)** | — | ✅ |
| **Commercial agency & client-delivery license (unlimited client projects)** | — | ✅ |

---

## 🚀 Quickstart (Community Schema Inspector)

Requires **Node.js 18+** (zero external `npm` dependencies):

```bash
git clone https://github.com/holok1815-S-04/openapi-to-mcp-server-compiler.git
cd openapi-to-mcp-server-compiler
npm test
npm run demo
```

### Upgrading to the Full Standalone MCP Server Compiler

Need to ship real MCP servers for internal enterprise microservices or client contracts without maintaining brittle SDK dependency trees?

👉 **[Download the Full Production Node/TS Kit on Gumroad (`https://holok.gumroad.com/l/eakxjv`)](https://holok.gumroad.com/l/eakxjv)** *(Use code **`LAUNCH30`** for 30% off)*.

---

## 🔗 Related Engineering Tools by `@holok1815-S-04`

- **[Parametric 3D CAD (`.DXF` / `.STL` / `.SVG`) & Instant CNC Quoter Engine](https://holok.gumroad.com/l/zgzmw)** — Zero-dependency CAD fabrication & BOM pricing engine for laser cutting, CNC machining, and 3D printing storefronts.
- **[Apify Store Commercial Scrapers & Monitors](https://apify.com/fluffy_propeller)** — Production Shopify price monitors, B2B e-commerce tech stack intelligence, and WCAG 2.2 AA compliance lead finders.

---

## 🇯🇵 日本語版パッケージ（BOOTH公式ショップ · 日本円決済対応）
日本語導入ドキュメント（README_JA.md）同梱の商用利用可能フルパッケージは **BOOTH** でもお求めいただけます：
👉 **[【商用可】OpenAPI 3.0 → MCP サーバー自動生成コンパイラ v2.0 (¥1,980 JPY)](https://holok-dev.booth.pm/items/9329590)**
