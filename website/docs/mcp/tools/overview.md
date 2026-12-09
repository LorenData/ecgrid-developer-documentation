---
title: Tools Overview
sidebar_position: 1
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-07-06: MCP tools overview - Greg Kolinski
2026-07-20: Group tools by product (Connectivity / DataSync / Translation) - Greg Kolinski
2026-07-20: Move connectivity tools into connectivity/ subfolder; add datasync tools - Greg Kolinski
2026-12-09: Sync against live tools.json: Connectivity 37→56, DataSync 5→6 (add set-inventory), Translation section built out with all 19 tools across 7 categories - Greg Kolinski
*/}

# Tools Reference

The ECGrid MCP Server hosts tools across three product groups: **Connectivity**, **DataSync (GPA)**, and **Translation**. Each product group requires its own credential header — a single connection can carry multiple headers.

Call `tools/list` at startup to get the current complete tool list with full input schemas — the response is always authoritative. For programmatic discovery, `GET https://mcp.ecgrid.io/tools.json` returns the same registry without authentication.

---

## Connectivity Tools

**Credential:** `X-Connectivity-API-Key` — your ECGrid API key

56 tools across 13 categories. All Connectivity tools are prefixed `connectivity_` and return structured JSON data.

| Category | Tools | Interactive UI |
|---|---|---|
| [System](./connectivity/system/get-version) | `get-version`, `get-status-list`, `hello-world` | — |
| [Users](./connectivity/users/get-user-by-id) | `get-user-by-id`, `get-user-by-login`, `get-user-me`, `list-users` | — |
| [Network](./connectivity/network/get-network-by-id) | `get-network-by-id` | — |
| [Mailboxes](./connectivity/mailboxes/get-mailbox-by-id) | `get-mailbox-by-id`, `get-mailbox-by-name`, `list-mailboxes`, `add-mailbox`, `update-mailbox`, `set-mailbox-status`, `change-mailbox-contacts`, `delete-mailbox` | `get-mailbox-by-id`, `list-mailboxes` |
| [ECGrid IDs](./connectivity/ecgrid-ids/get-ecgrid-id-by-id) | `get-ecgrid-id-by-id`, `find-edi-ids`, `list-ecgrid-ids-by-mailbox`, `add-id`, `update-id-description`, `set-id-status`, `change-id-routing-group`, `delete-id` | All read ops |
| [Partners](./connectivity/partners/get-partner-by-id) | `get-partner-by-id`, `list-partners`, `check-partner-config`, `get-partner-document-counts`, `add-partner`, `complete-partner`, `cancel-partner` | `get-partner-by-id`, `list-partners` |
| [Comms](./connectivity/comms/get-comm-by-id) | `get-comm-by-id`, `list-comms`, `find-comms`, `test-comm`, `check-ftp-access` | — |
| [Parcels](./connectivity/parcels/get-parcel-by-id) | `get-parcel-by-id`, `list-inbox-parcels`, `list-outbox-parcels`, `list-pending-inbox-parcels`, `cancel-parcel`, `send-test-parcel` | `get-parcel-by-id` |
| [Interchanges](./connectivity/interchanges/get-interchange-by-id) | `get-interchange-by-id`, `list-inbox-interchanges`, `list-outbox-interchanges`, `get-document-counts-by-status`, `cancel-interchange` | `get-interchange-by-id` |
| [Transactions](./connectivity/transactions/search-transactions) | `search-transactions` | `search-transactions` |
| [Callbacks](./connectivity/callbacks/get-callback-event-by-id) | `get-callback-event-by-id`, `get-callback-queue-by-id`, `list-callback-events`, `list-callback-queue` | — |
| [Carbon Copies](./connectivity/carbon-copies/get-carbon-copy-by-id) | `get-carbon-copy-by-id`, `list-carbon-copies` | — |
| [Keys](./connectivity/keys/get-key) | `get-key`, `list-keys` | — |

### Response Modes

**Structured JSON** — all Connectivity tools return a structured JSON data object. The AI interprets this and presents it to the user in plain language. Developers use it directly in their applications.

**Interactive UI components** — 10 tools additionally render a visual, browsable widget in Claude Desktop and Claude.ai alongside the AI's text response. The tool call, parameters, and JSON response are identical regardless of whether a UI component renders. Identified in the table above.

---

## DataSync Tools

**Credential:** `X-DataSync-API-Key` — your GPA Personal Access Token (PAT)

6 tools across 3 categories. All DataSync tools are prefixed `datasync_`.

| Category | Tools |
|---|---|
| [Company](./datasync/company/list-companies) | `list-companies` |
| [Catalog](./datasync/catalog/list-catalogs) | `list-catalogs`, `list-catalog-products` |
| [Product](./datasync/product/list-products) | `list-products`, `get-product-details`, `set-inventory` |

---

## Translation Tools

**Credential:** `X-Translation-API-Key` — your Simplify Personal Access Token (PAT)

19 tools across 7 categories. All Translation tools are prefixed `translation_`.

| Category | Tools |
|---|---|
| [Connection](./translation/connection/list-connections) | `list-connections`, `get-connection-by-id`, `update-connection` |
| [Document](./translation/document/search-documents) | `search-documents`, `count-processed-documents`, `list-document-errors` |
| [Flow](./translation/flow/list-flows) | `list-flows`, `get-flow-by-id` |
| [Lookup Table](./translation/lookup-table/list-lookup-tables) | `list-lookup-tables`, `create-lookup-table`, `list-lookup-values`, `update-lookup-values` |
| [Map](./translation/map/list-maps) | `list-maps`, `get-partner-map`, `list-partner-maps`, `list-map-links` |
| [Partner](./translation/partner/list-trading-partners) | `list-trading-partners` |
| [User](./translation/user/list-users) | `list-users`, `add-user` |
