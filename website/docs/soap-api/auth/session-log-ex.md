---
title: SessionLogEx
sidebar_position: 12
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP SessionLogEx reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# SessionLogEx

Retrieves the session and API-call log for an arbitrary user over a specified time window.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. No direct REST equivalent exists — see [Session](../../rest-api/auth/session.md) for the closest REST capability.

## Method Signature

```
ArrayOfSessionLogInfo SessionLogEx(string SessionID, int UserID, dateTime StartTime, dateTime EndTime, short MaxRecords)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()`. **Requires `NetOps` authority or higher** — this method inspects other users' activity and is not available to standard accounts |
| `UserID` | int | Yes | Numeric identifier of the user whose session log should be retrieved |
| `StartTime` | dateTime | Yes | Lower bound of the log window (UTC) — sessions starting at or after this time are included |
| `EndTime` | dateTime | Yes | Upper bound of the log window (UTC) — sessions starting at or before this time are included |
| `MaxRecords` | short | Yes | Maximum number of session records to return. Use a modest value (e.g. 100) for interactive queries |

## Response

Returns an `ArrayOfSessionLogInfo`. Each `SessionLogInfo` describes one session the user opened in the window and includes the sequence of API calls made during that session.

```xml
<!-- Example response XML -->
<SessionLogExResult>
  <SessionLogInfo>
    <SessionID>a1b2c3d4-...</SessionID>
    <StartTime>2026-12-07T14:22:10Z</StartTime>
    <EndTime>2026-12-07T14:58:03Z</EndTime>
    <Expires>2026-12-07T15:22:10Z</Expires>
    <NetworkID>100</NetworkID>
    <MailboxID>5001</MailboxID>
    <UserID>8821</UserID>
    <Status>Closed</Status>
    <Version>4.1</Version>
    <Events>
      <SessionEvents>
        <APICall>ParcelInbox</APICall>
        <Date>2026-12-07T14:22:15Z</Date>
        <Milliseconds>142</Milliseconds>
        <ip>203.0.113.42</ip>
        <ReturnCode>Success</ReturnCode>
        <Comment />
      </SessionEvents>
    </Events>
  </SessionLogInfo>
</SessionLogExResult>
```

> 📝 **Operations-only method:** `SessionLogEx` is reserved for `NetOps` and higher. Standard `NetworkAdmin` and user-level accounts should call [`SessionLog`](./session-log.md) instead, which returns only the caller's own session history. Attempting to call this method with insufficient authority returns an `AccessDenied` fault.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Pull the last 24 hours of session activity for user 8821 — requires NetOps authority
var end = DateTime.UtcNow;
var start = end.AddDays(-1);

var log = await client.SessionLogExAsync(
    sessionID,
    userID: 8821,
    startTime: start,
    endTime: end,
    maxRecords: 100);

foreach (var session in log)
{
    Console.WriteLine($"Session {session.SessionID} — {session.Events.Length} API calls, status {session.Status}");
}
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

XMLGregorianCalendar end = DatatypeFactory.newInstance().newXMLGregorianCalendar(new GregorianCalendar());
// ... compute start = end - 24h ...

ArrayOfSessionLogInfo log = port.SessionLogEx(sessionID, 8821, start, end, (short) 100);
System.out.println("Sessions returned: " + log.getSessionLogInfo().size());
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const end = new Date();
const start = new Date(end.getTime() - 24 * 60 * 60 * 1000);

const [result] = await client.SessionLogExAsync({
  SessionID: sessionId,
  UserID: 8821,
  StartTime: start.toISOString(),
  EndTime: end.toISOString(),
  MaxRecords: 100,
});
console.log('Sessions:', result.SessionLogExResult.SessionLogInfo);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from datetime import datetime, timedelta, timezone
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

end = datetime.now(timezone.utc)
start = end - timedelta(days=1)

log = client.service.SessionLogEx(
    SessionID=session_id,
    UserID=8821,
    StartTime=start,
    EndTime=end,
    MaxRecords=100,
)
for session in log.SessionLogInfo:
    print(f"Session {session.SessionID} — status {session.Status}")
```

</TabItem>
</Tabs>

## REST Equivalent

No direct REST equivalent. The closest REST capability is [Session](../../rest-api/auth/session.md), which returns the current caller's session metadata but does not expose cross-user session history or API call traces.
