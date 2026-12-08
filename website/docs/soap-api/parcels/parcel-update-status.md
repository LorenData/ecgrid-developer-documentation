---
title: ParcelUpdateStatus
sidebar_position: 27
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelUpdateStatus reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelUpdateStatus

Directly update the status of a parcel, optionally restricting the change to transaction-log entries only. This is an advanced operation typically used by integration partners whose downstream systems have final authority over delivery state.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/update-parcel.md).

> 📝 **Advanced operation:** Direct status overrides bypass the normal parcel lifecycle. They should be rare and auditable. Prefer the standard flow — [`ParcelDownloadConfirm`](./parcel-download.md), [`ParcelDownloadCancel`](./parcel-download-cancel.md), and [`ParcelDownloadReset`](./parcel-download-reset.md) — whenever it applies. Requires `MailboxAdmin` authority or higher.

## Method Signature

```
bool ParcelUpdateStatus(string SessionID, long ParcelID,
    ParcelStatus Status, bool TransLogOnly)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxAdmin` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel |
| `Status` | ParcelStatus | Yes | New status value to assign (see [Appendix — ENUMs](../../appendix/enums.md)) |
| `TransLogOnly` | bool | Yes | When `true`, record the status change only in the transaction log without altering the parcel's active state |

## Response

Returns `true` if the update succeeded, `false` otherwise.

```xml
<!-- Example response XML -->
<ParcelUpdateStatusResult>true</ParcelUpdateStatusResult>
```

## Variants

### ParcelUpdateLocalStatus

Updates a user-defined local status field on the parcel — an integer (`short`) owned by the integration partner that does not affect routing or ECGrid platform state. Use to track application-specific state (e.g. "queued for ERP import", "imported", "rejected by downstream").

```
bool ParcelUpdateLocalStatus(string SessionID, long ParcelID, short Status)
```

| Difference | Description |
|---|---|
| `Status` | `short` user-defined value (not a ParcelStatus enum) |
| `TransLogOnly` | Removed — local status always updates the parcel record |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — advanced override: mark a parcel as delivered because downstream confirmed
bool ok = await client.ParcelUpdateStatusAsync(
    sessionID,
    parcelID:     9876543,
    status:       ParcelStatus.InBoxTransferred,
    transLogOnly: false);

// Record a local workflow state without touching platform status
await client.ParcelUpdateLocalStatusAsync(sessionID, 9876543, (short)100);
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
boolean ok = port.ParcelUpdateStatus(
    sessionID, 9876543L, ParcelStatus.IN_BOX_TRANSFERRED, false);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelUpdateStatusAsync({
  SessionID: sessionId,
  ParcelID: 9876543,
  Status: 'InBoxTransferred',
  TransLogOnly: false,
});
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
ok = client.service.ParcelUpdateStatus(
    SessionID=session_id, ParcelID=9876543,
    Status='InBoxTransferred', TransLogOnly=False)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Update Parcel](../../rest-api/parcels/update-parcel.md).
