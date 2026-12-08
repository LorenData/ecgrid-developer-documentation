---
title: KeySet
sidebar_position: 2
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-05-07: Created SOAP API Keys - KeySet documentation page - Greg Kolinski
    2026-05-07: Add multi-language code tabs (cURL, C#, Java, Node.js, Python) - Greg Kolinski
    2026-12-08: Rewrite against live v4.1 prod WSDL — correct signature (8 params, bool return) and purpose (persistent key/value store attached to a system object, not API-key creation); keep KeySetMinutes variant - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# KeySet

Stores a persistent key/value pair attached to a specific ECGrid system object (mailbox, parcel, interconnect, etc.) with a day-based time-to-live.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/keys/create-key.md).

## Method Signature

```
bool KeySet(string SessionID, string Key, Objects SystemObject, long ObjectID,
    KeyVisibility Visibility, string Value, string Meta, int DaysToLive)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with MailboxUser or higher authority |
| `Key` | string | Yes | Key name to create or update |
| `SystemObject` | Objects | Yes | Object type the key is bound to (for example `Mailbox`, `Interconnect`, `Parcel`) |
| `ObjectID` | long | Yes | Numeric identifier of the object the key is bound to |
| `Visibility` | KeyVisibility | Yes | Scope at which the key is readable |
| `Value` | string | Yes | Value to store under the key |
| `Meta` | string | No | Optional metadata string stored alongside the value |
| `DaysToLive` | int | Yes | Lifetime of the key in days; after this window the key is automatically removed. Use `0` for no expiration |

## Response

Returns `true` if the key/value pair was successfully stored, or `false` if the operation failed.

```xml
<!-- Example response XML -->
<KeySetResult>true</KeySetResult>
```

> 📝 **Not an API key:** `KeySet` is a general-purpose key/value store scoped to a system object — it is not for creating user API keys. To create or retrieve a user API key, see [`GenerateAPIKey`](./generate-api-key.md) and [`UserGetAPIKey`](../users/user-get-api-key.md).

## Variants

### KeySetMinutes

Identical to `KeySet` but expresses the time-to-live in minutes instead of days — useful for short-lived values such as one-time webhook signing secrets or a short handoff token.

```
bool KeySetMinutes(string SessionID, string Key, Objects SystemObject,
    long ObjectID, KeyVisibility Visibility, string Value, string Meta,
    int MinutesToLive)
```

| Changed Parameter | Type | Description |
|---|---|---|
| `MinutesToLive` | int | Lifetime of the key in minutes (replaces `DaysToLive`); after this window the key is automatically removed |

## ENUMs

### Objects

| Value | Description |
|---|---|
| `System` | System-wide storage |
| `User` | Bound to a user record |
| `Network` | Bound to a network |
| `Mailbox` | Bound to a mailbox |
| `ECGridID` | Bound to a trading partner ID |
| `Interconnect` | Bound to an interconnect |
| `Migration` | Bound to a migration record |
| `Parcel` | Bound to a parcel |
| `Interchange` | Bound to an interchange |
| `CarbonCopy` | Bound to a carbon copy record |
| `CallBackEvent` | Bound to a callback event |
| `AS2` | Bound to an AS2 comm channel |
| `Comm` | Bound to a comm record |
| `GISB` | Bound to a GISB comm channel |
| `InterconnectNote` | Bound to an interconnect note |
| `PriceList` | Bound to a price list |
| `Contract` | Bound to a contract |
| `Invoice` | Bound to an invoice |
| `Manifest` | Bound to a manifest |

### KeyVisibility

| Value | Description |
|---|---|
| `Private` | Readable only by the owning user |
| `Shared` | Readable within the mailbox or network |
| `Public` | Readable by any authenticated session |
| `Session` | Readable only within the creating session |

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Store a short-lived webhook signing secret on a mailbox for 7 days
bool success = await client.KeySetAsync(
    sessionID,
    key:          "webhook-signing-secret",
    systemObject: Objects.Mailbox,
    objectID:     100,
    visibility:   KeyVisibility.Private,
    value:        "s3cr3t-rotate-me-weekly",
    meta:         "rotated:2026-12-08",
    daysToLive:   7);

if (!success)
    throw new InvalidOperationException("KeySet failed — check authority level and object scope.");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

boolean success = port.KeySet(
    sessionID,
    "webhook-signing-secret",
    Objects.MAILBOX,
    100L,
    KeyVisibility.PRIVATE,
    "s3cr3t-rotate-me-weekly",
    "rotated:2026-12-08",
    7);

System.out.println("KeySet success: " + success);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.KeySetAsync({
  SessionID:    sessionId,
  Key:          'webhook-signing-secret',
  SystemObject: 'Mailbox',
  ObjectID:     100,
  Visibility:   'Private',
  Value:        's3cr3t-rotate-me-weekly',
  Meta:         'rotated:2026-12-08',
  DaysToLive:   7,
});
console.log('KeySet success:', result.KeySetResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

success = client.service.KeySet(
    SessionID='your-session-id',
    Key='webhook-signing-secret',
    SystemObject='Mailbox',
    ObjectID=100,
    Visibility='Private',
    Value='s3cr3t-rotate-me-weekly',
    Meta='rotated:2026-12-08',
    DaysToLive=7,
)
print('KeySet success:', success)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Create Key](../../rest-api/keys/create-key.md) — `POST /v2/keys/create`.
