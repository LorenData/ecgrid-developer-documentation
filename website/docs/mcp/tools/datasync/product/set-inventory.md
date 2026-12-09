---
title: set-inventory
---

{/*
AI Attribution — Loren Data AI Use Policy §8.2
Tool: Claude Code (Anthropic)
2026-12-09: set-inventory tool reference from mcp.ecgrid.io tools.json - Greg Kolinski
*/}

# set-inventory

Set the available quantity (stock on hand) of a GPA (Global Product Access) product, or of one of its variants. The value is ABSOLUTE — it replaces the stored stock, it is not added to it. To "add 5" or "remove 3", first read the current value with [get-product-details](./get-product-details.md), compute the new total, and pass that. `0` marks the item out of stock.

Pass `variantId` to write one variant's stock; omit it to write the parent product's own stock. Product and variant stock are stored independently — writing one never changes the other. When the product has variants and the user did not say which one they mean (or that they mean the product itself), ask them before calling this tool.

Returns the SKU written, `previousQuantity` (the value just before the write; null when never set) and the new `availableQuantity`; repeating the same call is harmless. Company-scoped callers (CompanyAdmin / CompanyUser) are auto-scoped; Host / NetworkAdmin callers MUST pass `companyId`. Returns NOT_FOUND when no product matches the id, it is not visible to the caller, or `variantId` is not a variant of that product — nothing is written in that case.

## Tool Name

`datasync_product_set-inventory`

## Credential Required

`X-DataSync-API-Key` — your GPA Personal Access Token (PAT) with product write authority on the target company

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `request.productId` | string | Yes | The product's GUID id. For a variant, this is the parent product's id. |
| `request.availableQuantity` | integer \| null | Yes | The new stock level to store — an absolute value, not a change. Integer >= 0; `0` marks the item out of stock. |
| `request.variantId` | string \| null | No | Optional variant GUID id (a `variantId` from [get-product-details](./get-product-details.md)). When given, only that variant's stock is written; omit to write the parent product's own stock. |
| `request.companyId` | string \| null | No | Target company GUID for acting-on-behalf. Required only for Host / NetworkAdmin callers; ignored for company-scoped callers. |

## Response

Returns the SKU written along with the previous and new available quantities.

```json
{
  "productId": "d4e5f6a7-b8c9-0123-defa-234567890123",
  "variantId": null,
  "skuInternalIdentifier": "SKU-POLO-M-BLU",
  "previousQuantity": 500,
  "availableQuantity": 495
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `productId` | string | Product GUID that was written |
| `variantId` | string \| null | Variant GUID written, or `null` when the parent product's stock was written |
| `skuInternalIdentifier` | string | Internal SKU identifier of the row that was written |
| `previousQuantity` | integer \| null | The value stored just before this write; `null` when stock had never been set |
| `availableQuantity` | integer | The new stored available quantity |

## Example Call

```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "datasync_product_set-inventory",
    "arguments": {
      "request": {
        "productId": "d4e5f6a7-b8c9-0123-defa-234567890123",
        "availableQuantity": 495
      }
    }
  }
}
```

## Example Prompts

- `Set inventory for product d4e5f6a7-... to 495`
- `Mark SKU-POLO-M-BLU out of stock`
- `Update the stock on hand for this product's Blue/Medium variant to 120`

## See Also

- [get-product-details](./get-product-details.md) — read the current available quantity before computing a new value
- [list-products](./list-products.md) — find the product GUID to write to
- [list-companies](../company/list-companies.md) — resolve a `companyId` for Host / NetworkAdmin callers
