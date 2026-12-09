---
title: list-catalog-products
sidebar_position: 3
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-07-20: datasync_catalog_list-products tool reference - Greg Kolinski
2026-12-09: Lift missing semantics from tools.json spec (variants array + variantCount per product row) - Greg Kolinski
*/}

# list-catalog-products

List the products that belong to one specific GPA catalog. Use when you have a catalog id (from [list-catalogs](./list-catalogs.md)) and want the products inside it. Supports the same paging, search, sort, and product filters as [list-products](../product/list-products.md), scoped to the given catalog.

This lists products the caller **owns** within the catalog — it is not a buyer-facing browse of another company's catalog.

Company-scoped callers are auto-scoped. Host / NetworkAdmin callers must pass `companyId`.

## Tool Name

`datasync_catalog_list-products`

## Credential Required

`X-DataSync-API-Key` — your GPA Personal Access Token (PAT)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.catalogId` | string | **Yes** | The catalog's GUID id whose products to list. |
| `request.page` | integer \| null | No | 1-based page number. Omit for the first page. |
| `request.pageSize` | integer \| null | No | Page size (max 1000). Omit for backend default. |
| `request.search` | string \| null | No | Free-text search across product name and SKU. |
| `request.sortBy` | string \| null | No | Field to sort by. |
| `request.sortDesc` | boolean \| null | No | Sort descending when `true`. |
| `request.status` | string \| null | No | Filter by lifecycle status: `Active`, `Draft`, or `Archived`. |
| `request.productCategoryGlobal` | string \| null | No | Filter by global product-category code. |
| `request.currencyCodeIso` | string \| null | No | Filter by ISO currency code (e.g. `USD`). |
| `request.priceFrom` | number \| null | No | Minimum selling price (inclusive). |
| `request.priceTo` | number \| null | No | Maximum selling price (inclusive). |
| `request.stockFrom` | integer \| null | No | Minimum available quantity (inclusive). |
| `request.stockTo` | integer \| null | No | Maximum available quantity (inclusive). |
| `request.skuInternalIdentifier` | string \| null | No | Filter by internal SKU identifier. |
| `request.companyId` | string \| null | No | Target company GUID. Required for Host / NetworkAdmin callers; ignored for company-scoped callers. |

## Response

Returns a page of products plus pagination totals. Every product row carries a `variants` array of compact rows plus a `variantCount` integer. Each variant row includes variant id, SKU, UPC, NRF colour code, NRF size code, and stock. An empty array means the product genuinely has no variants. Variant pricing and option names are omitted here — call [get-product-details](../product/get-product-details.md) with the product's id for those.

```json
{
  "totalCount": 124,
  "totalPages": 2,
  "products": [
    {
      "id": "d4e5f6a7-b8c9-0123-defa-234567890123",
      "name": "Men's Polo Shirt",
      "skuInternalIdentifier": "SKU-POLO-M-BLU",
      "status": "Active",
      "productCategoryGlobal": "Apparel",
      "price": 29.99,
      "currencyCodeIso": "USD",
      "availableQuantity": 500,
      "variantCount": 2,
      "variants": [
        {
          "id": "e5f6a7b8-c9d0-1234-efab-345678901234",
          "sku": "SKU-POLO-M-BLU-S",
          "upc": "012345678905",
          "nrfColorCode": "162",
          "nrfSizeCode": "SML",
          "availableQuantity": 120
        },
        {
          "id": "f6a7b8c9-d0e1-2345-fabc-456789012345",
          "sku": "SKU-POLO-M-BLU-M",
          "upc": "012345678912",
          "nrfColorCode": "162",
          "nrfSizeCode": "MED",
          "availableQuantity": 380
        }
      ]
    }
  ]
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `totalCount` | integer | Total number of products in the catalog matching the filter |
| `totalPages` | integer | Total pages at the requested page size |
| `products` | array | Page of product records |
| `products[].id` | string | Product GUID — use as `productId` in [get-product-details](../product/get-product-details.md) |
| `products[].name` | string | Product name |
| `products[].skuInternalIdentifier` | string | Internal SKU identifier |
| `products[].status` | string | Lifecycle status: Active, Draft, or Archived |
| `products[].productCategoryGlobal` | string | Global product-category code |
| `products[].price` | number | Selling price |
| `products[].currencyCodeIso` | string | ISO currency code (e.g. USD) |
| `products[].availableQuantity` | integer | Current available stock quantity |
| `products[].variantCount` | integer | Number of variants for this product (`0` when the product has no variants) |
| `products[].variants` | array | Compact variant rows for this product; may be empty. Variant pricing and option names are excluded — use [get-product-details](../product/get-product-details.md) for those. |
| `products[].variants[].id` | string | Variant GUID |
| `products[].variants[].sku` | string | Variant SKU |
| `products[].variants[].upc` | string | Variant UPC / GTIN |
| `products[].variants[].nrfColorCode` | string | NRF standard colour code |
| `products[].variants[].nrfSizeCode` | string | NRF standard size code |
| `products[].variants[].availableQuantity` | integer | Current available stock for this variant |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "datasync_catalog_list-products",
    "arguments": {
      "request": {
        "catalogId": "c3d4e5f6-a7b8-9012-cdef-123456789012",
        "status": "Active",
        "search": "polo"
      }
    }
  }
}
```

## Example Prompts

- `What products are in catalog X?`
- `List active products in the Apparel Spring 2026 catalog`
- `Find polo shirts in my spring catalog`

## See Also

- [list-catalogs](./list-catalogs.md) — get a catalogId
- [list-products](../product/list-products.md) — list all products across all catalogs
- [get-product-details](../product/get-product-details.md) — get the full record for a single product
