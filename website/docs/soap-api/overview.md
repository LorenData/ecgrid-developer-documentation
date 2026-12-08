---
title: SOAP API Overview
sidebar_position: 0
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Created SOAP API overview page - Greg Kolinski
    2026-12-08: Rewrite API Section Coverage table to reflect expanded v4.1 prod coverage (154 pages, Ex/A variants collapsed) - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
    2026-12-08: Remove MailboxInBoxTimeout from Mailboxes row (page deleted — op no longer used); set sidebar_position: 0 so Overview sorts first - Greg Kolinski
*/}

# SOAP API Overview

The ECGridOS SOAP API (v4.1) is a established API in maintenance mode — it receives critical security fixes only and will not gain new features.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations, use the [REST API](../rest-api/overview.md) instead.

## Service Endpoint

| Resource | URL |
|---|---|
| Service | `https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx` |
| WSDL | `https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL` |
| Namespace | `http://www.ecgridos.net/` |

## Client Options

Choose a client strategy based on your project context.

| Library | Use Case |
|---|---|
| `dotnet-svcutil` | Recommended for new .NET 10 projects. Generates a typed proxy from the WSDL. |
| CoreWCF | Migrating existing WCF `.NET Framework` code to .NET 10. |
| Manual `HttpClient` | Minimal dependencies, full control over the raw SOAP envelope. |

### Generate a Typed Proxy with dotnet-svcutil

```bash
dotnet tool install --global dotnet-svcutil
dotnet-svcutil https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL
```

This generates `Reference.cs` containing the `ECGridOSClient` class and all data contract types. Add the generated file to your project and reference the `ServiceReference1` namespace (or rename as needed).

## Authentication

The SOAP API uses session-based authentication.

1. Call `Login()` with your credentials — it returns a `SessionID` string.
2. Pass that `SessionID` as the **first parameter** of every subsequent method call.
3. Call `Logout()` when the session is no longer needed.

```csharp
// .NET 10 — dotnet-svcutil generated proxy
using var client = new ECGridOSClient(binding, endpoint);

string sessionID = await client.LoginAsync(
    userName, password,
    "MyApp", "1.0", "My Company", "Dev Name", "dev@example.com");

// Use sessionID for all subsequent calls...

await client.LogoutAsync(sessionID);
```

Sessions expire automatically after a period of inactivity. Always call `Logout()` in a `finally` block to release server-side resources.

## API Section Coverage

Coverage below is against the live v4.1 prod WSDL. `Ex`, `A`, `Short`, and `Desc` variants are documented as `### Variants` subsections on the base operation page rather than separate pages.

| Section | Pages | Scope |
|---|---|---|
| [Auth & Sessions](./auth/login.md) | 10 | Login, Logout, WhoAmI, SessionLog, SessionLogEx, Version, ChangePassword, GeneratePassword, NowUTC, X400Format |
| [Networks](./networks/network-info.md) | 10 | Info, List, Update, StatusSummary, GetContact, SetContact, SetWebsite, X12Delimiters, OutageList, RootDeleteOnDownload |
| [Mailboxes](./mailboxes/mailbox-info.md) | 13 | Info, List, Add, Description, DeleteOnDownload, X12Delimiters, Managed, Activate, Name, SetContact, Suspend, Terminate, Use |
| [IDs](./ids/tp-info.md) | 16 | TPInfo, TPList, TPAdd, TPSearch, TPMove, TPAddVAN, TPActivate, TPSuspend, TPTerminate, TPFind, TPGetMailboxDefault, TPMoveMailbox, TPSetMailboxDefault, TPUpdateDataEMail, TPUpdateDescription, TPX12Delimiters |
| [Partners](./partners/interconnect-info.md) | 8 | InterconnectInfo (+GUID variant), Add, ListByStatus, ListByECGridID, Cancel, Count, Note, NoteList |
| [Parcels](./parcels/parcel-inbox.md) | 24 | Inbox + variants, Upload (+MFT), Download (+Cancel, Confirm, NoUpdate, Reset, S3), Info, Resend, AcknowledgmentNote, FindMailbagControlID (+To), InBoxArchive (+Ex/Short/Desc), InBoxStatus, Manifest, NoteList, OutBoxArchive, OutBoxError, OutBoxInProcess, SetMailbagControlID, Test, UpdateStatus (+LocalStatus) |
| [Interchanges](./interchanges/interchange-inbox.md) | 15 | InBox, OutBox, Info, Manifest, HeaderInfo (+B), Resend, Cancel, Date, InBoxArchive, InBoxPending, InBoxBlocked, OutBoxArchive, OutBoxPending, OutBoxBlocked, OutBoxNoRoute |
| [Callbacks](./callbacks/callback-add.md) | 8 | AddEx, EventInfo, EventListEx, PendingList, FailedList, QueueInfo, Test, EventSetStatus |
| [Carbon Copies](./carbon-copies/carbon-copy-add.md) | 6 | Add, Info, List, Activate, Suspend, Terminate |
| [Certificates](./certificates/certificate-add-public.md) | 5 | AddPublic, AddPrivate, CreatePrivate, RenewPrivate, Terminate |
| [Comms](./comms/comm-info.md) | 9 | Info, List, Find, Add, Update, Pair, SetPair, DefaultMailbox, SetStatus |
| [Users](./users/user-info.md) | 15 | Info, List, Add, Update, SetAuthLevel, GetAPIKey, Password, Reset, Suspend, Terminate, Activate, InfobyLogin, SendSMS, SetNetworkMailbox, ListLockedOut |
| [Keys](./keys/key-get.md) | 5 | Get, Set (+Minutes variant), List, Remove, GenerateAPIKey |
| [Reports](./reports/report-instant-stats.md) | 8 | InstantStats, InterchangeStats, MailboxStats, TrafficStats, Monthly, ByDate, MailboxInterchangeStats, TrafficStatsPublic |
| [Status Lists](./status-lists/status-list.md) | 1 | StatusList |

## For New Integrations

Use the [REST API](../rest-api/overview.md), which offers:

- API Key and JWT Bearer authentication — no session management required
- JSON request/response bodies
- Standard HTTP status codes
- 121 endpoints across 16 resource groups (v2.6)

See the [REST vs SOAP guide](../getting-started/rest-vs-soap.md) for a full comparison.
