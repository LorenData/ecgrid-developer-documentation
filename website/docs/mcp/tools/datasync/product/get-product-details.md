---
title: get-product-details
sidebar_position: 5
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-07-20: datasync_product_get-product-details tool reference - Greg Kolinski
2026-12-09: Lift missing variants[] + variantCount from Reference (every variant in full with pricing and option names) - Greg Kolinski
*/}

# get-product-details

Get the full detail of a single GPA (Global Product Access) product by its GUID id. Use when you already have a product id (from [list-products](./list-products.md) or [list-catalog-products](../catalog/list-catalog-products.md)) and want the complete record: SKU, name, description, pricing, currency, available quantity, status, and every variant in full.

Also returns `variants` — every variant of the product with its own SKU, barcodes, NRF colour/size codes and names, selling price, MSRP, stock, and the option choices that define it — plus `variantCount`. An empty `variants` array means the product genuinely has no variants. A variant has no status of its own; the product-level `status` governs all of them. Use this tool, not the list tools, when asked about a specific variant: the list tools summarise variants and omit their pricing and option names.

Pass an optional `catalogId` to scope catalog data and price visibility to one catalog. Returns NOT_FOUND when no product matches the id or it is not visible to the caller.

Company-scoped callers are auto-scoped. Host / NetworkAdmin callers must pass `companyId`.

## Tool Name

`datasync_product_get-product-details`

## Credential Required

`X-DataSync-API-Key` — your GPA Personal Access Token (PAT)

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.productId` | string | **Yes** | The product's GUID id. |
| `request.catalogId` | string \| null | No | Optional catalog GUID to scope catalog data and price visibility. |
| `request.companyId` | string \| null | No | Target company GUID. Required for Host / NetworkAdmin callers; ignored for company-scoped callers. |

## Response

Returns the full product record.

```json
{
  "id": "d4e5f6a7-b8c9-0123-defa-234567890123",
  "name": "Men's Polo Shirt",
  "description": "Classic fit cotton polo shirt, available in multiple colors.",
  "skuInternalIdentifier": "SKU-POLO-M-BLU",
  "status": "Active",
  "productCategoryGlobal": "Apparel",
  "price": 29.99,
  "currencyCodeIso": "USD",
  "availableQuantity": 500,
  "variantCount": 2,
  "variants": [
    {
      "id": "v1a2b3c4-d5e6-7890-abcd-ef0123456789",
      "sku": "SKU-POLO-M-BLU-SM",
      "upc": "012345678905",
      "nrfColorCode": "100",
      "nrfColorName": "Blue",
      "nrfSizeCode": "S",
      "nrfSizeName": "Small",
      "price": 29.99,
      "msrp": 34.99,
      "availableQuantity": 120,
      "options": { "color": "Blue", "size": "Small" }
    },
    {
      "id": "v2b3c4d5-e6f7-8901-bcde-f01234567890",
      "sku": "SKU-POLO-M-BLU-MD",
      "upc": "012345678912",
      "nrfColorCode": "100",
      "nrfColorName": "Blue",
      "nrfSizeCode": "M",
      "nrfSizeName": "Medium",
      "price": 29.99,
      "msrp": 34.99,
      "availableQuantity": 380,
      "options": { "color": "Blue", "size": "Medium" }
    }
  ],
  "created": "2025-11-01T00:00:00Z",
  "modified": "2026-06-15T08:45:00Z"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `id` | string | Product GUID |
| `name` | string | Product name |
| `description` | string | Full product description |
| `skuInternalIdentifier` | string | Internal SKU identifier |
| `status` | string | Lifecycle status: Active, Draft, or Archived (governs all variants — variants have no status of their own) |
| `productCategoryGlobal` | string | Global product-category code |
| `price` | number | Selling price (may be catalog-scoped when `catalogId` supplied) |
| `currencyCodeIso` | string | ISO currency code (e.g. USD) |
| `availableQuantity` | integer | Current available stock quantity |
| `variantCount` | integer | Number of variants (matches `variants.length`; `0` means no variants) |
| `variants` | array | Every variant of the product in full (empty array means the product genuinely has no variants) |
| `variants[].id` | string | Variant GUID |
| `variants[].sku` | string | Variant-specific SKU |
| `variants[].upc` | string | UPC / EAN barcode |
| `variants[].nrfColorCode` | string | NRF standard colour code |
| `variants[].nrfColorName` | string | NRF standard colour name |
| `variants[].nrfSizeCode` | string | NRF standard size code |
| `variants[].nrfSizeName` | string | NRF standard size name |
| `variants[].price` | number | Variant selling price |
| `variants[].msrp` | number | Manufacturer's suggested retail price |
| `variants[].availableQuantity` | integer | Variant-level available stock |
| `variants[].options` | object | Option choices that define this variant (e.g. `{ "color": "Blue", "size": "Small" }`) |
| `created` | string | ISO 8601 creation timestamp |
| `modified` | string | ISO 8601 last-modified timestamp |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "datasync_product_get-product-details",
    "arguments": {
      "request": {
        "productId": "d4e5f6a7-b8c9-0123-defa-234567890123"
      }
    }
  }
}
```

## Example Prompts

- `Show the full details for product d4e5f6a7-...`
- `What is the price and stock level for SKU-POLO-M-BLU?`
- `Get the description of product X`

## See Also

- [list-products](./list-products.md) — search and browse products to find a productId
- [list-catalog-products](../catalog/list-catalog-products.md) — products scoped to one catalog
