---
title: NowUTC
sidebar_position: 13
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP NowUTC reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# NowUTC

Returns the current UTC date and time as reported by the ECGridOS server.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. No direct REST equivalent exists — see [Version](../../rest-api/auth/version.md) for the closest REST utility endpoint.

## Method Signature

```
dateTime NowUTC()
```

## Parameters

This operation takes no parameters — no `SessionID` is required and it may be invoked anonymously.

## Response

Returns a single `dateTime` value representing the server's current UTC time.

```xml
<!-- Example response XML -->
<NowUTCResult>2026-12-07T19:42:08.123Z</NowUTCResult>
```

> 📝 **Clock drift check:** Use `NowUTC` to detect clock drift between your integration host and ECGridOS before scheduling time-sensitive operations (callback windows, signed certificate expirations, time-bounded session log queries). A difference greater than a few seconds suggests NTP sync issues on the client side and can cause signature validation failures in AS2 and certificate workflows.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Compare server UTC to local UTC to detect clock drift
DateTime serverUtc = await client.NowUTCAsync();
DateTime localUtc  = DateTime.UtcNow;

TimeSpan drift = serverUtc - localUtc;
Console.WriteLine($"Server UTC: {serverUtc:O}");
Console.WriteLine($"Clock drift: {drift.TotalSeconds:F2} seconds");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

XMLGregorianCalendar serverUtc = port.NowUTC();
System.out.println("Server UTC: " + serverUtc);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.NowUTCAsync({});
console.log('Server UTC:', result.NowUTCResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from datetime import datetime, timezone
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

server_utc = client.service.NowUTC()
local_utc = datetime.now(timezone.utc)
print(f"Server UTC: {server_utc}")
print(f"Drift: {(server_utc - local_utc).total_seconds():.2f} seconds")
```

</TabItem>
</Tabs>

## REST Equivalent

No direct REST equivalent. The closest REST utility is [Version](../../rest-api/auth/version.md), which returns server build information but does not report the current server clock.
