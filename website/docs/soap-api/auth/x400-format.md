---
title: X400Format
sidebar_position: 14
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP X400Format reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# X400Format

Converts a set of X.400 address elements into ECGrid's internal compatible address string format.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. No direct REST equivalent exists — see the [REST API Overview](../../rest-api/overview.md) for the current REST surface.

## Method Signature

```
string X400Format(string Country, string ADMD, string PRMD, string Organization,
                  string OrganizationalUnit1, string OrganizationalUnit2,
                  string OrganizationalUnit3, string OrganizationalUnit4,
                  string Surname, string GivenName, string Initials, string Generation,
                  string CommonName, string DDA, string X_121,
                  string N_ID, string T_TY, string T_ID)
```

## Parameters

This operation takes no `SessionID` — it is a pure formatting utility that may be invoked anonymously. All 18 X.400 address element parameters are optional (pass empty strings for unused fields).

| Parameter | Type | Required | Description |
|---|---|---|---|
| `Country` | string | No | ISO country code (e.g. `US`) |
| `ADMD` | string | No | Administration Management Domain name |
| `PRMD` | string | No | Private Management Domain name |
| `Organization` | string | No | Organization name |
| `OrganizationalUnit1` | string | No | First organizational unit |
| `OrganizationalUnit2` | string | No | Second organizational unit |
| `OrganizationalUnit3` | string | No | Third organizational unit |
| `OrganizationalUnit4` | string | No | Fourth organizational unit |
| `Surname` | string | No | Recipient surname |
| `GivenName` | string | No | Recipient given name |
| `Initials` | string | No | Recipient initials |
| `Generation` | string | No | Generational qualifier (e.g. `Jr`, `III`) |
| `CommonName` | string | No | Common name |
| `DDA` | string | No | Domain Defined Attribute (free-form key/value) |
| `X_121` | string | No | X.121 network address |
| `N_ID` | string | No | Numeric User ID (N-ID) |
| `T_TY` | string | No | Terminal Type (T-TY) |
| `T_ID` | string | No | Terminal ID (T-ID) |

## Response

Returns a single string containing the ECGrid-compatible representation of the X.400 address, with populated attributes concatenated in the canonical order.

```xml
<!-- Example response XML -->
<X400FormatResult>C=US;A= ;P=ACME;O=ACCOUNTING;S=SMITH;G=JOHN</X400FormatResult>
```

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — dotnet-svcutil generated proxy
// Convert X.400 elements to ECGrid internal format — no SessionID required
string formatted = await client.X400FormatAsync(
    Country: "US",
    ADMD: "",
    PRMD: "ACME",
    Organization: "ACCOUNTING",
    OrganizationalUnit1: "",
    OrganizationalUnit2: "",
    OrganizationalUnit3: "",
    OrganizationalUnit4: "",
    Surname: "SMITH",
    GivenName: "JOHN",
    Initials: "",
    Generation: "",
    CommonName: "",
    DDA: "",
    X_121: "",
    N_ID: "",
    T_TY: "",
    T_ID: "");

Console.WriteLine($"ECGrid address: {formatted}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
// JAX-WS generated client
// wsimport -s src https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL

ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();

String formatted = port.X400Format(
    "US", "", "ACME", "ACCOUNTING",
    "", "", "", "",
    "SMITH", "JOHN", "", "",
    "", "", "", "", "", "");
System.out.println("ECGrid address: " + formatted);
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
// npm install soap
import soap from 'soap';

const WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL';
const client = await soap.createClientAsync(WSDL);

const [result] = await client.X400FormatAsync({
  Country: 'US',
  ADMD: '',
  PRMD: 'ACME',
  Organization: 'ACCOUNTING',
  OrganizationalUnit1: '',
  OrganizationalUnit2: '',
  OrganizationalUnit3: '',
  OrganizationalUnit4: '',
  Surname: 'SMITH',
  GivenName: 'JOHN',
  Initials: '',
  Generation: '',
  CommonName: '',
  DDA: '',
  X_121: '',
  N_ID: '',
  T_TY: '',
  T_ID: '',
});
console.log('ECGrid address:', result.X400FormatResult);
```

</TabItem>
<TabItem value="python" label="Python">

```python
# pip install zeep
from zeep import Client

WSDL = 'https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL'
client = Client(WSDL)

formatted = client.service.X400Format(
    Country='US', ADMD='', PRMD='ACME', Organization='ACCOUNTING',
    OrganizationalUnit1='', OrganizationalUnit2='',
    OrganizationalUnit3='', OrganizationalUnit4='',
    Surname='SMITH', GivenName='JOHN', Initials='', Generation='',
    CommonName='', DDA='', X_121='',
    N_ID='', T_TY='', T_ID='',
)
print('ECGrid address:', formatted)
```

</TabItem>
</Tabs>

## REST Equivalent

No direct REST equivalent. X.400 addressing is a legacy telex/EDI routing concept not surfaced in the REST API. See the [REST API Overview](../../rest-api/overview.md) for the current REST surface.
