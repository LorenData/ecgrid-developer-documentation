---
sidebar_position: 0
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-11-20: Add Simplify API reference page - NguyenLeVy13 */}

# Simplify API Overview

The Simplify API lets your systems work with your Simplify account: manage flows, maps, structures and connections, send and track documents, and run transformations.

## Base URL

```
https://{host}/api
```

`{host}` is the address of the Simplify environment you sign in to. All paths in this documentation start with `/api`.

## Authentication

Send a token in the `Authorization` header of every request, except the few endpoints marked as not needing one:

```
Authorization: Bearer {token}
```

### Use a Personal Access Token

For your scripts and integrations, use a **personal access token**. It is the recommended way to call the API:

- Your integration does not need to sign in. Signing in with an email and password is meant for people using the Simplify web application and asks for a two-factor code sent by email, so an unattended integration cannot complete it.
- It can be limited to only the permissions your integration needs.
- It keeps working until it expires or you revoke it. You choose the expiry date, or none.
- Revoking it does not affect your password or your other tokens.

To create one:

1. Sign in to Simplify, open **Profile** from the user menu, and select the **Personal Access Tokens** tab.
2. Create a token. Give it a name, an optional expiry date, and either full access or the permissions it needs.
3. Copy the token and store it safely. It is shown only once.
4. Send it in the `Authorization` header of each request:

```bash
curl https://{host}/api/personal-access-tokens/available-permissions \
  -H "Authorization: Bearer {token}"
```

The token acts as your user, so it can never do more than your user is allowed to do. You can also create, list and revoke tokens through the API, see [Personal Access Tokens](#personal-access-tokens).

### Token Types

The API accepts four kinds of token:

| Token | Who uses it | Notes |
|---|---|---|
| Personal access token | Your own scripts and server-to-server integrations | **Recommended.** Created in Simplify under your user. Can be limited to selected permissions. |
| Client credentials token | Tools that can only authenticate with OAuth client credentials | Create a client secret under **Profile → API Credentials**, then exchange it for a short-lived token with [Get an Access Token with Client Credentials](oauth/create-o-auth-token.md). Request a new token when it expires. |
| Account token | Applications and services you authorize through the Simplify sign-in (identity provider) | Limited by its scopes, see below. Not accepted on endpoints marked *closed*. |
| Browser session | The Simplify web application | Not meant for integrations. |

Use a personal access token unless your tool requires OAuth client credentials.

If your integration currently signs in with an email and password, it keeps working for now, but this is no longer supported for integrations. Move it to a personal access token.

### Account token scopes

Each endpoint page has an **Access** table that states what an account token needs:

| Access | Meaning |
|---|---|
| `read` | Needs the `simplify:read` scope. |
| `write` | Changes data. Needs both `simplify:read` and `simplify:write`. |
| closed | Account tokens are not accepted. Use a browser session or a personal access token. |
| not needed | No token is needed. |

The token also acts as a Simplify user, so that user must have the **Permission** listed on the endpoint page (for example `FlowRead`).

Account tokens are for server-side callers. The API does not accept cross-origin browser calls.

### The authenticated caller

Endpoint descriptions call the user a token acts as **the authenticated caller**, or **the caller**. Every kind of token acts as the user it belongs to, so the caller sees and changes what that user's account may.

| Phrase | Meaning |
|---|---|
| visible to the authenticated caller | A host account sees all data. A reseller sees its own data and the data of the accounts under it. Any other account sees its own data. |
| users the caller manages | A host account manages every user. A reseller manages the users of its accounts. Any other account manages only itself. |

## Request and Response Format

- Request and response bodies are JSON (`Content-Type: application/json`) unless an endpoint says otherwise, for example file downloads.
- Property names are camelCase. Property names in requests are not case-sensitive.
- Enum values are sent and returned as strings, such as `"Active"`.
- Properties whose value is `null` are left out of responses.
- Dates and times are ISO 8601 in UTC, such as `2026-10-29T08:30:00Z`.
- File content inside JSON is a base64 string.
- Responses are returned directly, without an envelope. Each endpoint page lists its success status; most updates and deletes return `204 No Content`.

## Headers

| Header | Direction | Description |
|---|---|---|
| `Authorization` | Request | `Bearer {token}`. |
| `Content-Type` | Request | `application/json` for requests with a body. |
| `X-Culture` | Request | Optional. Language of error messages: `en-US` (default), `de-DE`, `es-ES`, `fr-FR`, `it-IT`, `vi-VN`. |
| `x-correlation-id` | Response | Identifies the request. Quote it when you contact support. |

## Pagination

List endpoints that return a grid take these fields (in the JSON body for `POST …/grid`, otherwise in the query string):

| Field | Type | Description |
|---|---|---|
| `page` | integer | Page number, starting at 1. Default 1. |
| `pageSize` | integer | Items per page. Default 50, maximum 100. |
| `orders` | array | Sort order. Each item has `id` (a field name of the returned items) and `desc` (boolean). |
| `filters` | array | Filters. Each item has `id` (a field name of the returned items) and `values` (array of strings). Text fields match when they contain any of the values; other fields match when they equal one of them. |

```json
{
  "page": 1,
  "pageSize": 50,
  "orders": [{ "id": "createdOn", "desc": true }],
  "filters": [{ "id": "status", "values": ["Completed", "Rejected"] }]
}
```

The response wraps the page in `items` and `meta`:

```json
{
  "items": [],
  "meta": {
    "pageCount": 4,
    "totalItemCount": 180,
    "pageNumber": 1,
    "pageSize": 50,
    "hasPreviousPage": false,
    "hasNextPage": true,
    "isFirstPage": true,
    "isLastPage": false,
    "firstItemOnPage": 1,
    "lastItemOnPage": 50
  }
}
```

## Errors

Errors use the [Problem Details](https://www.rfc-editor.org/rfc/rfc7807) format:

```json
{
  "type": "https://httpstatuses.io/404",
  "title": "Not Found",
  "status": 404,
  "detail": "…",
  "instance": "/api/flows/0b6f4a52-3c1e-4d0a-9a51-6a3f2c9d7e10",
  "traceId": "…"
}
```

| Status | Meaning |
|---|---|
| `400` | The request is not valid, or the action is not allowed in the current state. `detail` explains why. |
| `401` | The token is missing, invalid or expired. |
| `403` | The token or user is not allowed to call this endpoint. |
| `404` | The item does not exist or belongs to another account. |
| `429` | Too many requests, see [Rate Limits](#rate-limits). |
| `503` | A service Simplify depends on is not reachable. Try again later. |

Validation errors list every problem in `errors`:

```json
{
  "title": "Bad Request",
  "status": 400,
  "detail": "One or more errors occurred.",
  "errors": ["'Name' must not be empty."]
}
```

### Account token errors

When the API refuses an account token, the body also has a `code`:

| Status | `code` | What to do |
|---|---|---|
| 401 | `invalid_token` | The access token is not valid for this API. Request a new token for the Simplify API audience. |
| 401 | `token_expired` | The access token has expired. Request a new token. |
| 401 | `missing_read_scope` | The token does not carry `simplify:read`. Request a token with `simplify:read`. |
| 401 | `not_account_session` | The token was not issued for an account session. Sign in to the account and request a new token. |
| 401 | `mfa_required` | The token does not prove multi-factor authentication. Sign in with multi-factor authentication and request a new token. |
| 401 | `user_not_linked` | The token is not linked to an active Simplify user. |
| 401 | `account_locked` | The Simplify user is locked out. |
| 401 | `password_reset_required` | The Simplify user must reset the password first. |
| 403 | `closed_to_account_tokens` | This endpoint does not accept account tokens. Use a browser session or a personal access token. |
| 403 | `insufficient_scope` | This endpoint changes data and needs `simplify:write`. |
| 403 | `missing_permission` | The user does not have the permission this endpoint needs. |
| 403 | `outside_account_reach` | The token cannot act on this user's account. |

## Rate Limits

- Each user can make up to **1,000 requests per minute**. Calls without a user share a limit per host.
- Webhooks for a custom connector are limited to **60 requests per minute per connection**.

Above the limit the API returns `429 Too Many Requests`. Wait for the next minute and retry.

## Endpoints by Resource Group

{/* endpoints-table:start */}
| Resource group | Endpoints |
|---|---|
| [About](#about) | 2 |
| [Certification Programs](#certification-programs) | 15 |
| [Connections](#connections) | 15 |
| [Custom Connectors](#custom-connectors) | 16 |
| [Custom Processes](#custom-processes) | 9 |
| [Dashboard](#dashboard) | 12 |
| [Doc Types](#doc-types) | 28 |
| [Documents](#documents) | 21 |
| [ECGrid Search](#ecgrid-search) | 4 |
| [EDI Configs](#edi-configs) | 6 |
| [Email Notifications](#email-notifications) | 8 |
| [Email Templates](#email-templates) | 5 |
| [Flow Instances](#flow-instances) | 16 |
| [Flows](#flows) | 23 |
| [Global Counters](#global-counters) | 4 |
| [Groups](#groups) | 8 |
| [HTML Templates](#html-templates) | 8 |
| [Integrations](#integrations) | 11 |
| [Lookup Tables](#lookup-tables) | 14 |
| [Maps](#maps) | 27 |
| [Notifications](#notifications) | 3 |
| [OAuth](#oauth) | 1 |
| [Partner Links](#partner-links) | 10 |
| [Partners](#partners) | 4 |
| [Personal Access Tokens](#personal-access-tokens) | 5 |
| [Rules](#rules) | 5 |
| [Schedule Document Reports](#schedule-document-reports) | 6 |
| [Structures](#structures) | 14 |
| [User Filters](#user-filters) | 2 |
| [User Logs](#user-logs) | 4 |
| [Users](#users) | 35 |
| [Webhooks](#webhooks) | 1 |
| [Workflows](#workflows) | 3 |

### About

| Endpoint | Description |
|---|---|
| `GET /api/about` | [Get Server Information](about/get-server-info.md) |
| `GET /api/about/change-log` | [Get the Change Log](about/get-change-log.md) |

### Certification Programs

| Endpoint | Description |
|---|---|
| `POST /api/certification-programs` | [Create a Certification Program](certification-programs/create-certification-program.md) |
| `GET /api/certification-programs/list` | [List Certification Programs](certification-programs/get-certification-program-list.md) |
| `GET /api/certification-programs/report` | [Get Certification Program Report](certification-programs/get-certification-program-report.md) |
| `POST /api/certification-programs/send-email` | [Send an Email to Vendors](certification-programs/send-email-to-vendor.md) |
| `GET /api/certification-programs/{certificationProgramId}/flows/list` | [List Flows for a Certification Program](certification-programs/get-certification-program-flow-list.md) |
| `DELETE /api/certification-programs/{certificationProgramId}/flows/{flowId}` | [Remove a Flow from a Certification Program](certification-programs/delete-certification-program-flow.md) |
| `POST /api/certification-programs/{certificationProgramId}/vendors` | [Create a Certification Program Vendor](certification-programs/create-certification-program-vendor.md) |
| `POST /api/certification-programs/{certificationProgramId}/vendors/import` | [Import Certification Program Vendors](certification-programs/import-certification-program-vendor.md) |
| `GET /api/certification-programs/{certificationProgramId}/vendors/list` | [List Certification Program Vendors](certification-programs/get-certification-program-vendor-list.md) |
| `DELETE /api/certification-programs/{certificationProgramId}/vendors/{id}` | [Delete a Certification Program Vendor](certification-programs/delete-certification-program-vendor.md) |
| `PUT /api/certification-programs/{certificationProgramId}/vendors/{id}` | [Update a Certification Program Vendor](certification-programs/update-certification-program-vendor.md) |
| `DELETE /api/certification-programs/{id}` | [Delete a Certification Program](certification-programs/delete-certification-program.md) |
| `GET /api/certification-programs/{id}` | [Get a Certification Program](certification-programs/get-certification-program.md) |
| `PUT /api/certification-programs/{id}` | [Update a Certification Program](certification-programs/update-certification-program.md) |
| `PUT /api/certification-programs/{id}/flows` | [Replace Certification Program Flows](certification-programs/update-certification-program-flows.md) |

### Connections

| Endpoint | Description |
|---|---|
| `POST /api/connections/add/{integrationId}` | [Create a Connection](connections/add-connection.md) |
| `GET /api/connections/auth-url/{integrationId}` | [Get a Connection Authorization URL](connections/get-auth-url.md) |
| `GET /api/connections/business-central-config` | [Get Business Central Connection Setup Data](connections/get-business-central-config.md) |
| `GET /api/connections/google-drive-config` | [Get Google Drive Connection Setup Data](connections/get-google-drive-config.md) |
| `POST /api/connections/grid` | [Get Connections with Filtering and Pagination](connections/get-connection-data-grid.md) |
| `POST /api/connections/http-connector/execute` | [Execute an HTTP Connector Request](connections/execute-http-connector.md) |
| `GET /api/connections/infor-config` | [Get Infor Connection Setup Data](connections/get-infor-config.md) |
| `GET /api/connections/list` | [List Connections](connections/get-connection-list.md) |
| `DELETE /api/connections/{id}` | [Delete a Connection](connections/uninstall-connection.md) |
| `PUT /api/connections/{id}` | [Update a Connection](connections/update-connection.md) |
| `GET /api/connections/{id}/download-config` | [Download a Connection Config File](connections/download-connection-config-file.md) |
| `GET /api/connections/{id}/download-service` | [Download a Windows Service Installer](connections/download-installer.md) |
| `PUT /api/connections/{id}/regenerate-webhook-secret` | [Regenerate a Custom Connector Webhook Secret](connections/regenerate-custom-connector-webhook-secret.md) |
| `GET /api/connections/{id}/test` | [Test a Connection](connections/test-connection.md) |
| `GET /api/connections/{id}/webhook-urls` | [Get Custom Connector Webhook URLs](connections/get-custom-connector-webhook-urls.md) |

### Custom Connectors

| Endpoint | Description |
|---|---|
| `POST /api/custom-connectors` | [Create a Custom Connector](custom-connectors/add-custom-connector.md) |
| `GET /api/custom-connectors/download-sdk` | [Download a Custom Connector SDK File](custom-connectors/download-custom-connector-sdk.md) |
| `POST /api/custom-connectors/grid` | [Get Custom Connector Uploads with Filtering and Pagination](custom-connectors/get-custom-connector-upload-history-grid.md) |
| `GET /api/custom-connectors/list` | [List Custom Connectors](custom-connectors/get-custom-connector-list.md) |
| `GET /api/custom-connectors/schema/{integrationId}` | [Get a Custom Connector Schema](custom-connectors/get-custom-connector-schema.md) |
| `DELETE /api/custom-connectors/versions/{customConnectorVersionId:guid}` | [Delete a Custom Connector Version](custom-connectors/delete-custom-connector-version.md) |
| `PUT /api/custom-connectors/versions/{customConnectorVersionId:guid}/status` | [Set Custom Connector Version Status](custom-connectors/set-custom-connector-version-status.md) |
| `DELETE /api/custom-connectors/{customConnectorId:guid}` | [Delete a Custom Connector](custom-connectors/delete-custom-connector.md) |
| `PUT /api/custom-connectors/{customConnectorId:guid}` | [Update a Custom Connector](custom-connectors/update-custom-connector.md) |
| `PUT /api/custom-connectors/{customConnectorId:guid}/toggle` | [Enable or Disable a Custom Connector](custom-connectors/toggle-custom-connector.md) |
| `POST /api/custom-connectors/{customConnectorId:guid}/versions` | [Upload a Custom Connector Version](custom-connectors/upload-custom-connector-version.md) |
| `PUT /api/custom-connectors/{customConnectorId}/default-version` | [Set Default Custom Connector Version](custom-connectors/set-default-custom-connector-version.md) |
| `GET /api/custom-connectors/{customConnectorId}/dependent-flows` | [List Flows Using a Custom Connector](custom-connectors/get-custom-connector-dependent-flows.md) |
| `GET /api/custom-connectors/{customConnectorId}/detail` | [Get a Custom Connector](custom-connectors/get-custom-connector-detail.md) |
| `GET /api/custom-connectors/{customConnectorId}/failed-attempts` | [List Failed Custom Connector Uploads](custom-connectors/get-custom-connector-failed-build-attempts.md) |
| `GET /api/custom-connectors/{customConnectorId}/versions` | [List Custom Connector Versions](custom-connectors/get-custom-connector-versions.md) |

### Custom Processes

| Endpoint | Description |
|---|---|
| `POST /api/custom-processes` | [Create a Custom Process](custom-processes/create-custom-process.md) |
| `POST /api/custom-processes/grid` | [Get Custom Processes with Filtering and Pagination](custom-processes/get-custom-process-grid.md) |
| `GET /api/custom-processes/list` | [List Enabled Custom Processes](custom-processes/get-custom-process-list.md) |
| `DELETE /api/custom-processes/{id}` | [Delete a Custom Process](custom-processes/delete-custom-process.md) |
| `PUT /api/custom-processes/{id}` | [Update a Custom Process](custom-processes/update-custom-process.md) |
| `POST /api/custom-processes/{id}/compile` | [Compile a Custom Process](custom-processes/compile-custom-process.md) |
| `GET /api/custom-processes/{id}/download` | [Download a Custom Process File](custom-processes/download-custom-process.md) |
| `POST /api/custom-processes/{id}/test` | [Test a Custom Process](custom-processes/test-custom-process.md) |
| `PUT /api/custom-processes/{id}/toggle` | [Toggle a Custom Process](custom-processes/toggle-custom-process.md) |

### Dashboard

| Endpoint | Description |
|---|---|
| `GET /api/dashboard/reports/completed` | [Get Completed Documents Report](dashboard/get-completed-document-report.md) |
| `GET /api/dashboard/reports/detail` | [List Dashboard Report Documents](dashboard/get-report-detail.md) |
| `GET /api/dashboard/reports/download` | [Download Dashboard Report Documents](dashboard/download-report.md) |
| `GET /api/dashboard/reports/download-flow-not-matched` | [Download Flow Not Matched Report](dashboard/download-flow-not-matched-report.md) |
| `GET /api/dashboard/reports/download-rejected` | [Download Rejected Documents Report](dashboard/download-rejected-report.md) |
| `GET /api/dashboard/reports/flow-not-matched` | [Get Flow Not Matched Count](dashboard/get-flow-not-matched-document-report.md) |
| `POST /api/dashboard/reports/flow-not-matched-grid` | [Get a Report's Flow Not Matched Documents with Filtering and Pagination](dashboard/get-flow-not-matched-document-report-grid.md) |
| `POST /api/dashboard/reports/grid` | [Get a Report's Documents with Filtering and Pagination](dashboard/get-report-grid.md) |
| `GET /api/dashboard/reports/incomplete` | [Get Incomplete Flow Runs Report](dashboard/get-incomplete-flow-instance-report.md) |
| `GET /api/dashboard/reports/partner` | [Get Top Partners Report](dashboard/get-partner-document-report.md) |
| `GET /api/dashboard/reports/rejected` | [Get Rejected Documents Count](dashboard/get-rejected-document-report.md) |
| `POST /api/dashboard/reports/rejected-grid` | [Get a Report's Rejected Documents with Filtering and Pagination](dashboard/get-rejected-document-report-grid.md) |

### Doc Types

| Endpoint | Description |
|---|---|
| `POST /api/doc-types` | [Create a Document Type](doc-types/create-doc-type.md) |
| `POST /api/doc-types/check-availability` | [Check Document Type Availability](doc-types/check-doc-type-availability.md) |
| `POST /api/doc-types/create-edi-doctype` | [Create an EDI Document Type](doc-types/create-edi-doc-type.md) |
| `POST /api/doc-types/create-with-structure` | [Create a Document Type with Structure](doc-types/create-doc-type-with-structure.md) |
| `GET /api/doc-types/edi-tags` | [List EDI Tags](doc-types/get-edi-tags.md) |
| `GET /api/doc-types/edi-versions` | [List EDI Versions](doc-types/get-edi-versions.md) |
| `GET /api/doc-types/filter-options` | [List Document Type Filter Options](doc-types/get-doc-type-filter-options.md) |
| `POST /api/doc-types/generate-edi-structure` | [Generate an EDI Structure](doc-types/generate-edi-structure.md) |
| `POST /api/doc-types/generate-structure` | [Generate a Structure from a Sample File](doc-types/generate-structure.md) |
| `POST /api/doc-types/grid` | [Get Document Types with Filtering and Pagination](doc-types/get-doc-type-data-grid.md) |
| `GET /api/doc-types/list` | [List Document Types](doc-types/get-doc-type-list.md) |
| `GET /api/doc-types/{docTypeId}/configs` | [Get Document Type Settings](doc-types/get-doc-type-config.md) |
| `POST /api/doc-types/{docTypeId}/configs` | [Create Document Type Settings](doc-types/create-doc-type-config.md) |
| `PUT /api/doc-types/{docTypeId}/configs` | [Update Document Type Settings](doc-types/update-doc-type-config.md) |
| `DELETE /api/doc-types/{docTypeId}/configs/{id}` | [Delete Document Type Settings](doc-types/delete-doc-type-config.md) |
| `DELETE /api/doc-types/{docTypeId}/detectors` | [Delete Document Type Detectors](doc-types/delete-current-doc-detectors.md) |
| `POST /api/doc-types/{docTypeId}/detectors` | [Create a Document Type Detector](doc-types/create-doc-detector.md) |
| `POST /api/doc-types/{docTypeId}/detectors/clone` | [Clone Document Type Detectors](doc-types/clone-doc-detectors.md) |
| `GET /api/doc-types/{docTypeId}/detectors/list` | [List Document Type Detectors](doc-types/get-doc-detector-list.md) |
| `DELETE /api/doc-types/{docTypeId}/detectors/{id}` | [Delete a Document Type Detector](doc-types/delete-doc-detector.md) |
| `GET /api/doc-types/{docTypeId}/detectors/{id}` | [Get a Document Type Detector](doc-types/get-doc-detector.md) |
| `PUT /api/doc-types/{docTypeId}/detectors/{id}` | [Update a Document Type Detector](doc-types/update-doc-detector.md) |
| `POST /api/doc-types/{docTypeId}/test-parse` | [Test Parsing a File with a Document Type](doc-types/upload-parse-document.md) |
| `DELETE /api/doc-types/{id}` | [Delete a Document Type](doc-types/delete-doc-type.md) |
| `GET /api/doc-types/{id}` | [Get a Document Type](doc-types/get-doc-type.md) |
| `PUT /api/doc-types/{id}` | [Update a Document Type](doc-types/update-doc-type.md) |
| `POST /api/doc-types/{id}/clone` | [Clone a Document Type](doc-types/clone-doc-type.md) |
| `GET /api/doc-types/{id}/dependencies` | [Get Document Type Dependencies](doc-types/get-doc-type-dependencies.md) |

### Documents

| Endpoint | Description |
|---|---|
| `POST /api/docs` | [Upload a Document](documents/upload-document.md) |
| `POST /api/docs/bulk-action/{actionType}` | [Reprocess Documents in Bulk](documents/bulk-action-reject-document.md) |
| `GET /api/docs/details` | [Get Document Details by External ID](documents/get-document-details-by-external-id.md) |
| `GET /api/docs/edi-list` | [List EDI Documents Sent to a VAN](documents/get-edi-document-list.md) |
| `GET /api/docs/edi-status` | [Get EDI Document Status](documents/get-edi-document-status.md) |
| `POST /api/docs/generate-ack` | [Generate an EDI Acknowledgement](documents/generate-ack.md) |
| `POST /api/docs/rejected-grid` | [Get Rejected Documents with Filtering and Pagination](documents/get-rejected-document-data-grid.md) |
| `GET /api/docs/simplify-api-documents` | [List Documents Waiting for Download](documents/get-simplify-api-documents.md) |
| `POST /api/docs/test-flow` | [Trigger a Flow with a Test Document](documents/test-init-flow.md) |
| `POST /api/docs/van/report` | [Get VAN Acknowledgement Report](documents/get-van-report.md) |
| `POST /api/docs/{DocumentId}/reprocess` | [Reprocess a Rejected Document](documents/rerun-rejected-document.md) |
| `POST /api/docs/{DocumentId}/resend-ack` | [Resend an Acknowledgement](documents/resend-ack.md) |
| `PUT /api/docs/{documentId}/integration-status` | [Update a Document's Integration Status](documents/update-document-integration-status.md) |
| `DELETE /api/docs/{documentId}/suspended` | [Remove a Document from the Batch Release Queue](documents/remove-suspended-file.md) |
| `POST /api/docs/{documentId}/van/ack` | [Upload an Acknowledgement for a Document](documents/upload-ack-document.md) |
| `PUT /api/docs/{documentId}/van/ack-status` | [Update an Acknowledgement Status](documents/update-ack.md) |
| `GET /api/docs/{id}` | [Get Document Content](documents/get-document-content.md) |
| `GET /api/docs/{id}/byte-content` | [Download Document Content as Base64](documents/download-byte-content.md) |
| `GET /api/docs/{id}/content` | [Download Document Content as Text](documents/download-content.md) |
| `GET /api/docs/{id}/error` | [Get a Document's Error](documents/get-document-error.md) |
| `GET /api/docs/{id}/mapping-logs` | [Get a Document's Mapping Log](documents/get-document-mapping-log.md) |

### ECGrid Search

| Endpoint | Description |
|---|---|
| `GET /api/ecgrid-search/docs` | [Search ECGrid Documents](ecgrid-search/get-ec-grid-document-list.md) |
| `POST /api/ecgrid-search/support-request` | [Submit ECGrid Support Request](ecgrid-search/submit-ec-grid-support-request.md) |
| `GET /api/ecgrid-search/tp-search` | [Search ECGrid Trading Partners](ecgrid-search/search-ec-grid-tps.md) |
| `GET /api/ecgrid-search/user-info` | [Get ECGrid Account Info](ecgrid-search/get-ec-grid-user-info.md) |

### EDI Configs

| Endpoint | Description |
|---|---|
| `POST /api/edi-configs` | [Create an EDI Configuration](edi-configs/create-edi-config.md) |
| `GET /api/edi-configs/doc-types` | [List Available EDI Document Types](edi-configs/get-available-doc-types.md) |
| `POST /api/edi-configs/grid` | [Get EDI Configurations with Filtering and Pagination](edi-configs/get-edi-config-data-grid.md) |
| `DELETE /api/edi-configs/{id}` | [Delete an EDI Configuration](edi-configs/delete-edi-config.md) |
| `GET /api/edi-configs/{id}` | [Get an EDI Configuration](edi-configs/get-edi-config.md) |
| `PUT /api/edi-configs/{id}` | [Update an EDI Configuration](edi-configs/update-edi-config.md) |

### Email Notifications

| Endpoint | Description |
|---|---|
| `POST /api/email-notifications` | [Create an Email Notification](email-notifications/create-email-notification.md) |
| `GET /api/email-notifications/connections` | [List Connections for Email Notifications](email-notifications/get-connections.md) |
| `GET /api/email-notifications/customers` | [List Customers for Email Notifications](email-notifications/get-customers.md) |
| `GET /api/email-notifications/flows` | [List Flows for Email Notifications](email-notifications/get-flows.md) |
| `POST /api/email-notifications/grid` | [Get Email Notifications with Filtering and Pagination](email-notifications/get-email-notification-data-grid.md) |
| `DELETE /api/email-notifications/{id}` | [Delete an Email Notification](email-notifications/delete-email-notification.md) |
| `PUT /api/email-notifications/{id}` | [Update an Email Notification](email-notifications/update-email-notification.md) |
| `PUT /api/email-notifications/{id}/toggle` | [Enable or Disable an Email Notification](email-notifications/toggle-email-notification.md) |

### Email Templates

| Endpoint | Description |
|---|---|
| `POST /api/email-templates` | [Create an Email Template](email-templates/create-email-template.md) |
| `GET /api/email-templates/list` | [List Email Templates](email-templates/get-email-template-list.md) |
| `DELETE /api/email-templates/{id}` | [Delete an Email Template](email-templates/delete-email-template.md) |
| `PUT /api/email-templates/{id}` | [Update an Email Template](email-templates/update-email-template.md) |
| `GET /api/email-templates/{id}/content` | [Get Email Template Content](email-templates/get-email-template-content.md) |

### Flow Instances

| Endpoint | Description |
|---|---|
| `POST /api/flow-instances/archived-documents-grid` | [Get Archived Documents with Filtering and Pagination](flow-instances/get-archived-document-data-grid.md) |
| `POST /api/flow-instances/bulk-action/{actionType}` | [Execute Bulk Action on Flow Runs](flow-instances/bulk-action-flow-instance.md) |
| `GET /api/flow-instances/documents-counts` | [Get Flow Run and Document Counts](flow-instances/get-documents-counts.md) |
| `GET /api/flow-instances/documents-usage` | [Get Document Usage](flow-instances/get-documents-usage.md) |
| `POST /api/flow-instances/export` | [Export Flow Runs](flow-instances/export-flow-instance.md) |
| `GET /api/flow-instances/exports/{token}` | [Download a Flow Run Export](flow-instances/get-export.md) |
| `POST /api/flow-instances/grid` | [Get Flow Runs with Filtering and Pagination](flow-instances/get-flow-instance-data-grid.md) |
| `GET /api/flow-instances/grid-config/current` | [Get Flow Run Grid Settings](flow-instances/get-current-flow-instances-grid-config.md) |
| `POST /api/flow-instances/grid-config/current` | [Save Flow Run Grid Settings](flow-instances/update-current-flow-instances-grid-config.md) |
| `POST /api/flow-instances/removed-grid` | [Get Flow Runs of Removed Flows with Filtering and Pagination](flow-instances/get-removed-flow-instance-data-grid.md) |
| `GET /api/flow-instances/{flowInstanceId}/audits` | [List Flow Run Audit Events](flow-instances/get-flow-instance-audit-list.md) |
| `POST /api/flow-instances/{flowInstanceId}/doc/{documentId}/reprocess` | [Reprocess a Flow Run Document](flow-instances/rerun-flow-instance.md) |
| `POST /api/flow-instances/{flowInstanceId}/retrigger-shopify-order` | [Retrigger a Shopify Order](flow-instances/retrigger-shopify-order.md) |
| `DELETE /api/flow-instances/{id}` | [Delete a Flow Run](flow-instances/delete-flow-instance.md) |
| `PUT /api/flow-instances/{id}/failure-resolved` | [Mark a Flow Run as Failure Resolved](flow-instances/failure-resolver.md) |
| `POST /api/flow-instances/{id}/validation-resolver` | [Resolve Document Validation Errors](flow-instances/validation-resolver.md) |

### Flows

| Endpoint | Description |
|---|---|
| `POST /api/flows` | [Create a Flow](flows/create-flow.md) |
| `POST /api/flows/bulk-action/{actionType}` | [Toggle Flows in Bulk](flows/bulk-action-flows.md) |
| `POST /api/flows/grid` | [Get Flows with Filtering and Pagination](flows/get-flow-data-grid.md) |
| `GET /api/flows/list` | [List Flows with Runs](flows/get-flow-list.md) |
| `POST /api/flows/step-partners` | [List Step Partners](flows/get-step-partner-list.md) |
| `GET /api/flows/transfer-triggers` | [List FTP and SFTP Triggers](flows/get-transfer-trigger-list.md) |
| `GET /api/flows/trigger-options` | [List Flow Trigger Options](flows/get-flow-trigger-options.md) |
| `POST /api/flows/{flowId}/builtin-steps` | [Create a Built-in Step](flows/create-builtin-step.md) |
| `DELETE /api/flows/{flowId}/builtin-steps/{id}` | [Delete a Built-in Step](flows/delete-builtin-step.md) |
| `PUT /api/flows/{flowId}/builtin-steps/{stepId}` | [Update a Built-in Step](flows/update-builtin-step.md) |
| `GET /api/flows/{flowId}/steps` | [List Flow Steps](flows/get-step-list.md) |
| `POST /api/flows/{flowId}/steps` | [Create a Flow Step](flows/create-step.md) |
| `DELETE /api/flows/{flowId}/steps/{id}` | [Delete a Flow Step](flows/delete-step.md) |
| `GET /api/flows/{flowId}/steps/{id}` | [Get a Flow Step](flows/get-step.md) |
| `PUT /api/flows/{flowId}/steps/{id}` | [Update a Flow Step](flows/update-step.md) |
| `DELETE /api/flows/{id}` | [Delete a Flow](flows/delete-flow.md) |
| `GET /api/flows/{id}` | [Get a Flow](flows/get-flow.md) |
| `PUT /api/flows/{id}` | [Update a Flow](flows/update-flow.md) |
| `POST /api/flows/{id}/clone` | [Clone a Flow](flows/clone-flow.md) |
| `PUT /api/flows/{id}/toggle` | [Toggle a Flow](flows/toggle-flow.md) |
| `PUT /api/flows/{id}/toggle-testing` | [Toggle Flow Test Mode](flows/toggle-internal-testing.md) |
| `POST /api/flows/{id}/trigger` | [Trigger a Flow](flows/trigger-flow.md) |
| `POST /api/flows/{id}/trigger-pull-ack` | [Trigger Pull Acknowledgement](flows/trigger-pull-ack.md) |

### Global Counters

| Endpoint | Description |
|---|---|
| `POST /api/global-counters` | [Create a Global Counter](global-counters/create-global-counter.md) |
| `POST /api/global-counters/grid` | [Get Global Counters with Filtering and Pagination](global-counters/get-global-counter-data-grid.md) |
| `GET /api/global-counters/list` | [List Global Counters](global-counters/get-global-counter-list.md) |
| `DELETE /api/global-counters/{id}` | [Delete a Global Counter](global-counters/delete-global-counter.md) |

### Groups

| Endpoint | Description |
|---|---|
| `POST /api/groups` | [Create a Group](groups/create-group.md) |
| `POST /api/groups/grid` | [Get Groups with Filtering and Pagination](groups/get-group-data-grid.md) |
| `GET /api/groups/list` | [List Groups](groups/get-group-list.md) |
| `POST /api/groups/{groupId}/permissions` | [Set Group Permissions](groups/create-or-update-permission.md) |
| `GET /api/groups/{groupId}/permissions/list` | [List Group Permissions](groups/get-group-permission-list.md) |
| `DELETE /api/groups/{id}` | [Delete a Group](groups/delete-group.md) |
| `GET /api/groups/{id}` | [Get a Group](groups/get-group.md) |
| `PUT /api/groups/{id}` | [Update a Group](groups/update-group.md) |

### HTML Templates

| Endpoint | Description |
|---|---|
| `POST /api/html-templates` | [Create an HTML Template](html-templates/create-html-template.md) |
| `POST /api/html-templates/grid` | [Get HTML Templates with Filtering and Pagination](html-templates/get-html-template-grid.md) |
| `GET /api/html-templates/list` | [List HTML Templates](html-templates/get-html-template-list.md) |
| `GET /api/html-templates/methods` | [List HTML Template Methods](html-templates/get-generate-template-methods.md) |
| `DELETE /api/html-templates/{id}` | [Delete an HTML Template](html-templates/delete-html-template.md) |
| `GET /api/html-templates/{id}` | [Get an HTML Template](html-templates/get-html-template.md) |
| `PUT /api/html-templates/{id}` | [Update an HTML Template](html-templates/update-html-template.md) |
| `GET /api/html-templates/{id}/download` | [Download an HTML Template](html-templates/download-html-template.md) |

### Integrations

| Endpoint | Description |
|---|---|
| `GET /api/integrations/actions` | [List Actions After Document Type](integrations/get-support-action-list.md) |
| `POST /api/integrations/actions/grid` | [Get Actions with Filtering and Pagination](integrations/get-action-data-grid.md) |
| `GET /api/integrations/actions/list` | [List Actions](integrations/get-action-list.md) |
| `POST /api/integrations/actions/{id}` | [Update Action Document Types](integrations/update-action.md) |
| `GET /api/integrations/azure-storage/connections/{connectionId}/containers` | [List Azure Storage Containers](integrations/get-az-storage-containers.md) |
| `GET /api/integrations/list` | [List Integrations](integrations/get-integration-list.md) |
| `GET /api/integrations/shopify/connections/{connectionId}/metafields/{ownerType}` | [List Shopify Metafields](integrations/get-shopify-metafields.md) |
| `GET /api/integrations/van/connections/{connectionId}/senders` | [List VAN Senders](integrations/get-van-sender-list.md) |
| `GET /api/integrations/zoho/connections/{connectionId}/triggers` | [List Zoho Trigger Fields](integrations/get-zoho-triggers.md) |
| `GET /api/integrations/{id}` | [Get Integration](integrations/get-integration.md) |
| `GET /api/integrations/{integrationId}/connections/{connectionId}/config-options` | [List QuickBooks Account Options](integrations/get-qb-config-options.md) |

### Lookup Tables

| Endpoint | Description |
|---|---|
| `POST /api/lookup-tables` | [Create a Lookup Table](lookup-tables/create-lookup-table.md) |
| `POST /api/lookup-tables/grid` | [Get Lookup Tables with Filtering and Pagination](lookup-tables/get-lookup-table-data-grid.md) |
| `GET /api/lookup-tables/list` | [List Lookup Tables](lookup-tables/get-lookup-table-list.md) |
| `DELETE /api/lookup-tables/{id}` | [Delete a Lookup Table](lookup-tables/delete-lookup-table.md) |
| `GET /api/lookup-tables/{id}` | [Get a Lookup Table](lookup-tables/get-lookup-table.md) |
| `PUT /api/lookup-tables/{id}` | [Update a Lookup Table](lookup-tables/update-lookup-table.md) |
| `PUT /api/lookup-tables/{id}/default` | [Set a Lookup Table Default Value](lookup-tables/set-default-lookup-value.md) |
| `GET /api/lookup-tables/{id}/export` | [Export Lookup Table Values](lookup-tables/export-lookup-table.md) |
| `POST /api/lookup-tables/{id}/import` | [Import Lookup Table Values](lookup-tables/import-lookup-table.md) |
| `POST /api/lookup-tables/{tableId}/values` | [Create a Lookup Value](lookup-tables/create-lookup-value.md) |
| `POST /api/lookup-tables/{tableId}/values/grid` | [Get Lookup Values with Filtering and Pagination](lookup-tables/get-lookup-value-data-grid.md) |
| `POST /api/lookup-tables/{tableId}/values/list` | [Get Lookup Values with Field Filtering and Pagination](lookup-tables/get-lookup-value-list.md) |
| `DELETE /api/lookup-tables/{tableId}/values/{id}` | [Delete a Lookup Value](lookup-tables/delete-lookup-value.md) |
| `PUT /api/lookup-tables/{tableId}/values/{id}` | [Update a Lookup Value](lookup-tables/update-lookup-value.md) |

### Maps

| Endpoint | Description |
|---|---|
| `POST /api/maps` | [Create a Map](maps/create-map.md) |
| `GET /api/maps/current` | [Get a Map by Document Types](maps/get-current-map.md) |
| `GET /api/maps/export` | [Export Map Links and Rules](maps/export-map-links.md) |
| `POST /api/maps/grid` | [Get Maps with Filtering and Pagination](maps/get-map-data-grid.md) |
| `POST /api/maps/import` | [Import Map Links](maps/import-map-links.md) |
| `GET /api/maps/list` | [List Maps](maps/get-map-list.md) |
| `GET /api/maps/map-packs` | [List Map Packs](maps/get-map-packs.md) |
| `GET /api/maps/methods` | [List Map Functions](maps/get-methods.md) |
| `GET /api/maps/notes` | [Get Map Notes](maps/get-notes.md) |
| `POST /api/maps/notes` | [Save Map Notes](maps/update-notes.md) |
| `DELETE /api/maps/{id}` | [Delete a Map](maps/delete-map.md) |
| `GET /api/maps/{id}` | [Get a Map](maps/get-map.md) |
| `PUT /api/maps/{id}` | [Update a Map](maps/update-map.md) |
| `POST /api/maps/{id}/clone` | [Clone a Map](maps/clone-map.md) |
| `POST /api/maps/{id}/compile` | [Compile a Map](maps/compile-map.md) |
| `POST /api/maps/{id}/revert/{backupId}` | [Restore a Map from a Backup](maps/revert-map.md) |
| `GET /api/maps/{id}/rule-resolution` | [Get a Map Rule Resolution Report](maps/get-map-rule-resolution.md) |
| `PUT /api/maps/{id}/standalone` | [Update Map Standalone Setting](maps/update-map-standalone.md) |
| `GET /api/maps/{mapId}/export` | [Export a Map](maps/export-map-by-id.md) |
| `GET /api/maps/{mapId}/links` | [Get Map Link Tree](maps/get-map-link-list.md) |
| `POST /api/maps/{mapId}/links` | [Create a Map Link](maps/create-map-link.md) |
| `POST /api/maps/{mapId}/links/clone` | [Clone Map Links](maps/create-clone-map-link.md) |
| `PUT /api/maps/{mapId}/links/clone` | [Update Cloned Map Links](maps/update-clone-map-link.md) |
| `POST /api/maps/{mapId}/links/delete-nested` | [Delete a Map Link with Children](maps/delete-nested-map-link.md) |
| `DELETE /api/maps/{mapId}/links/{id}` | [Delete a Map Link](maps/delete-map-link.md) |
| `PUT /api/maps/{mapId}/links/{id}` | [Update a Map Link](maps/update-map-link.md) |
| `POST /api/maps/{mapId}/test` | [Test a Map](maps/run-map-test.md) |

### Notifications

| Endpoint | Description |
|---|---|
| `GET /api/notifications/banners` | [List Banner Notifications](notifications/get-banner-notifications.md) |
| `GET /api/notifications/{id}/detail` | [Get Notification Detail](notifications/get-notification-detail.md) |
| `PUT /api/notifications/{notificationId}/dismiss` | [Dismiss a Notification](notifications/dismiss-notification.md) |

### OAuth

| Endpoint | Description |
|---|---|
| `POST /api/oauth/token` | [Create Access Token](oauth/create-o-auth-token.md) |

### Partner Links

| Endpoint | Description |
|---|---|
| `POST /api/partner-links` | [Create a Partner Link](partner-links/create-partner-link.md) |
| `POST /api/partner-links/grid` | [Get Partner Links with Filtering and Pagination](partner-links/get-partner-link-data-grid.md) |
| `DELETE /api/partner-links/{id}` | [Delete a Partner Link](partner-links/delete-partner-link.md) |
| `GET /api/partner-links/{id}` | [Get a Partner Link](partner-links/get-partner-link.md) |
| `PUT /api/partner-links/{id}` | [Update a Partner Link](partner-links/update-partner-link.md) |
| `POST /api/partner-links/{id}/import` | [Import Integration Keys](partner-links/import-integration-key.md) |
| `DELETE /api/partner-links/{id}/keys` | [Delete Integration Keys of a Partner Link](partner-links/delete-integration-key.md) |
| `POST /api/partner-links/{id}/keys` | [Update Integration Keys of a Partner Link](partner-links/add-integration-key.md) |
| `POST /api/partner-links/{id}/keys/list` | [Get a Partner Link's Integration Keys with Filtering and Pagination](partner-links/get-integration-key-list.md) |
| `GET /api/partner-links/{id}/partner/maps/list` | [List Maps of a Linked Partner](partner-links/get-partner-map-list.md) |

### Partners

| Endpoint | Description |
|---|---|
| `POST /api/partners` | [Create a Partner](partners/create-partner.md) |
| `GET /api/partners/download` | [Download Partner Maps](partners/download-partner-maps.md) |
| `GET /api/partners/grid` | [List Partners with Details](partners/get-partner-data-grid.md) |
| `PUT /api/partners/{id}` | [Update a Partner](partners/update-partner.md) |

### Personal Access Tokens

| Endpoint | Description |
|---|---|
| `POST /api/personal-access-tokens` | [Create a Personal Access Token](personal-access-tokens/create-personal-access-token.md) |
| `GET /api/personal-access-tokens/available-permissions` | [List Available Token Permissions](personal-access-tokens/get-available-permissions.md) |
| `POST /api/personal-access-tokens/grid` | [Get Personal Access Tokens with Filtering and Pagination](personal-access-tokens/get-personal-access-token-data-grid.md) |
| `GET /api/personal-access-tokens/{id}` | [Get a Personal Access Token](personal-access-tokens/get-personal-access-token.md) |
| `PUT /api/personal-access-tokens/{id}/revoke` | [Revoke a Personal Access Token](personal-access-tokens/revoke-personal-access-token.md) |

### Rules

| Endpoint | Description |
|---|---|
| `POST /api/rules` | [Create a Rule](rules/create-rule.md) |
| `GET /api/rules/list` | [List Rules of a Document Type](rules/get-rule-list.md) |
| `GET /api/rules/list-levels` | [List Rules by Level](rules/get-rule-list-with-levels.md) |
| `DELETE /api/rules/{id}` | [Delete a Rule](rules/delete-rule.md) |
| `PUT /api/rules/{id}` | [Update a Rule](rules/update-rule.md) |

### Schedule Document Reports

| Endpoint | Description |
|---|---|
| `POST /api/schedule-document-reports` | [Create Scheduled Document Report](schedule-document-reports/create-schedule-document-report.md) |
| `GET /api/schedule-document-reports/customer-filter-options` | [List Report Filter Customers](schedule-document-reports/get-customer-filter-option.md) |
| `POST /api/schedule-document-reports/grid` | [Get Scheduled Document Reports with Filtering and Pagination](schedule-document-reports/get-schedule-document-report-grid.md) |
| `DELETE /api/schedule-document-reports/{id}` | [Delete Scheduled Document Report](schedule-document-reports/delete-schedule-document-report.md) |
| `PUT /api/schedule-document-reports/{id}` | [Update Scheduled Document Report](schedule-document-reports/update-schedule-document-report.md) |
| `PUT /api/schedule-document-reports/{id}/toggle` | [Toggle Scheduled Document Report](schedule-document-reports/toggle-schedule-document-report.md) |

### Structures

| Endpoint | Description |
|---|---|
| `GET /api/structures` | [Get a Structure](structures/get-structure.md) |
| `POST /api/structures` | [Create a Structure](structures/create-structure.md) |
| `GET /api/structures/config/current` | [Get Structure Settings](structures/get-current-structure-config.md) |
| `POST /api/structures/detect-changes` | [Detect Structure Changes](structures/detect-structure-changes.md) |
| `GET /api/structures/extract-values/suggest-names` | [List Friendly Name Suggestions](structures/suggest-friendly-name.md) |
| `GET /api/structures/extract-values/suggest-xpaths` | [List Extracted Value Suggestions](structures/get-extract-value-suggestion.md) |
| `POST /api/structures/import` | [Import a Structure](structures/import-structure.md) |
| `DELETE /api/structures/{id}` | [Delete a Structure](structures/delete-structure.md) |
| `GET /api/structures/{id}` | [Export a Structure](structures/export-structure.md) |
| `PUT /api/structures/{id}` | [Update a Structure](structures/update-structure.md) |
| `POST /api/structures/{id}/clone` | [Clone a Structure](structures/clone-structure.md) |
| `GET /api/structures/{id}/edi-structure-config` | [Get an EDI Structure File](structures/get-edi-structure-config.md) |
| `GET /api/structures/{id}/edi-structure-config/download` | [Download an EDI Structure File](structures/download-edi-structure-config.md) |
| `POST /api/structures/{id}/edi-structure-config/upload` | [Upload an EDI Structure File](structures/upload-edi-structure-config.md) |

### User Filters

| Endpoint | Description |
|---|---|
| `GET /api/user-filters` | [Get Saved Filter Set](user-filters/get-filter-set.md) |
| `POST /api/user-filters` | [Save Filter Set](user-filters/update-filter-set.md) |

### User Logs

| Endpoint | Description |
|---|---|
| `POST /api/user-logs/download` | [Download User Log as CSV](user-logs/download-user-log.md) |
| `GET /api/user-logs/filter-options` | [Get User Log Filter Options](user-logs/get-user-log-filter-options.md) |
| `POST /api/user-logs/grid` | [Get User Log Entries with Filtering and Pagination](user-logs/get-user-log-data-grid.md) |
| `GET /api/user-logs/{id}/related-entities` | [Get Entities Related to a Log Entry](user-logs/get-user-log-related-entities.md) |

### Users

| Endpoint | Description |
|---|---|
| `POST /api/users` | [Create User](users/create-user.md) |
| `PUT /api/users/change-password` | [Change Password](users/change-password.md) |
| `PUT /api/users/culture` | [Update Culture](users/update-culture.md) |
| `GET /api/users/current` | [Get the Caller's Profile](users/get-current.md) |
| `PUT /api/users/current` | [Update the Caller's Profile](users/update-current.md) |
| `PUT /api/users/current/flow-notification-config/toggle/{type}` | [Toggle Flow Notification Setting](users/toggle-flow-notification-config.md) |
| `GET /api/users/current/flow-notification-config/{type}` | [Get Flow Notification Setting](users/get-flow-notification-config.md) |
| `PUT /api/users/enable-certification-program` | [Enable Certification Program](users/enable-certification-program-users.md) |
| `GET /api/users/encodes` | [List Text Encodings](users/get-encode-list.md) |
| `POST /api/users/grid` | [Get Users with Filtering and Pagination](users/get-user-data-grid.md) |
| `GET /api/users/list` | [List Users](users/get-user-list.md) |
| `GET /api/users/partners` | [List Partner Names](users/get-partner-list.md) |
| `GET /api/users/roles` | [List User Roles](users/get-role-list.md) |
| `GET /api/users/signing-key` | [Get Signing Key](users/get-signing-key.md) |
| `POST /api/users/signing-key` | [Generate Signing Key](users/generate-signing-key.md) |
| `GET /api/users/signing-key/public-key` | [Download Signing Public Key](users/download-public-key.md) |
| `POST /api/users/signing-key/regenerate` | [Regenerate Signing Key](users/regenerate-signing-key.md) |
| `GET /api/users/time-zones` | [List Time Zones](users/get-time-zone-list.md) |
| `PUT /api/users/toggle/{id}` | [Toggle User Ban](users/toggle-user.md) |
| `GET /api/users/{id}` | [Get User](users/get-user.md) |
| `PUT /api/users/{id}` | [Update User](users/update-user.md) |
| `PUT /api/users/{id}/contact` | [Update Contact Information](users/update-contact.md) |
| `POST /api/users/{id}/schedule` | [Update User Scheduled Report](users/update-schedule.md) |
| `PUT /api/users/{id}/settings` | [Update User Settings](users/update-setting.md) |
| `PUT /api/users/{id}/toggle-certification-program` | [Toggle Certification Program](users/toggle-user-certification-program.md) |
| `PUT /api/users/{id}/update-password` | [Set User Password](users/update-password.md) |
| `PUT /api/users/{id}/user-config` | [Update User Configuration](users/update-user-config.md) |
| `DELETE /api/users/{userId}` | [Delete User](users/delete-users.md) |
| `POST /api/users/{userId}/client-secret` | [Create Client Secret](users/create-client-secret.md) |
| `POST /api/users/{userId}/client-secret/grid` | [Get Client Secrets with Filtering and Pagination](users/get-user-client-secret-data-grid.md) |
| `PUT /api/users/{userId}/client-secret/{clientSecretId}/revoke` | [Revoke Client Secret](users/revoke-client-secret.md) |
| `POST /api/users/{userId}/webhook` | [Create Webhook](users/create-webhook.md) |
| `POST /api/users/{userId}/webhook/grid` | [Get Webhooks with Filtering and Pagination](users/get-webhook-data-grid.md) |
| `DELETE /api/users/{userId}/webhook/{id}` | [Delete Webhook](users/delete-webhook.md) |
| `PUT /api/users/{userId}/webhook/{id}` | [Update Webhook](users/update-webhook.md) |

### Webhooks

| Endpoint | Description |
|---|---|
| `POST /api/webhooks/custom/{alias}/{connectionId}/{triggerKey}` | [Receive a Custom Connector Webhook](webhooks/custom-connector-notification.md) |

### Workflows

| Endpoint | Description |
|---|---|
| `POST /api/workflows` | [Execute a Standalone Map](workflows/execute-workflow.md) |
| `GET /api/workflows/maps` | [List Standalone Maps](workflows/get-standalone-maps.md) |
| `GET /api/workflows/{externalId}` | [Get a Transformation Result](workflows/get-workflow.md) |
{/* endpoints-table:end */}
