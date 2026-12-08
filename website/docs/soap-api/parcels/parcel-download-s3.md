---
title: ParcelDownloadS3
sidebar_position: 15
---
{/* AI Attribution — Loren Data AI Use Policy §8.2 | Tool: Claude Code (Anthropic) | 2026-12-08: Created SOAP ParcelDownloadS3 reference page from v4.1 prod WSDL - Greg Kolinski
    2026-12-08: Convert admonitions to blockquotes per CLAUDE.md "What to Avoid" rule — fixes :::caution rendering as literal text - Greg Kolinski
*/}

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# ParcelDownloadS3

Download a parcel from the inbox or archive by writing it directly to an AWS S3 bucket under the caller's control. Use this when parcel payloads are too large to practically transfer in-band via SOAP, or when the receiving pipeline consumes files directly from S3.

> ⚠️ **Established API:** The SOAP API is in maintenance mode. For new integrations use the [REST equivalent](../../rest-api/parcels/download-parcel.md).

## Method Signature

```
string ParcelDownloadS3(string SessionID, long ParcelID,
    string AccessKey, string SecretKey,
    string Bucket, string Prefix, string Region)
```

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `SessionID` | string | Yes | Active session token from `Login()` with `MailboxUser` or higher authority |
| `ParcelID` | long | Yes | Unique identifier of the parcel to download |
| `AccessKey` | string | Yes | AWS IAM access key with `s3:PutObject` permission on the target bucket |
| `SecretKey` | string | Yes | AWS IAM secret key paired with `AccessKey` |
| `Bucket` | string | Yes | Target S3 bucket name |
| `Prefix` | string | No | Optional key prefix (folder path) within the bucket |
| `Region` | string | Yes | AWS region of the bucket (e.g. `us-east-1`) |

## Response

Returns the full S3 object key (including any prefix) where the parcel was written, or an empty string on failure.

```xml
<!-- Example response XML -->
<ParcelDownloadS3Result>inbound/ecgrid/9876543_invoice_20261208.edi</ParcelDownloadS3Result>
```

> 📝 **Credential handling:** The `AccessKey` / `SecretKey` pair is transmitted to ECGridOS inside the SOAP envelope. Use a dedicated IAM user scoped to `s3:PutObject` on a single prefix and rotate credentials regularly. Do not reuse your root AWS credentials.

## Code Examples

<Tabs groupId="lang">
<TabItem value="csharp" label="C#">

```csharp
// .NET 10 — load AWS credentials from IConfiguration / environment
var key    = config["AWS:AccessKey"];
var secret = config["AWS:SecretKey"];

string s3Key = await client.ParcelDownloadS3Async(
    sessionID,
    parcelID:  9876543,
    accessKey: key,
    secretKey: secret,
    bucket:    "edi-inbound",
    prefix:    "ecgrid/",
    region:    "us-east-1");

Console.WriteLine($"Parcel written to s3://edi-inbound/{s3Key}");
```

</TabItem>
<TabItem value="java" label="Java">

```java
ECGridOS service = new ECGridOS();
ECGridOSPortType port = service.getECGridOSPort();
String s3Key = port.ParcelDownloadS3(
    sessionID, 9876543L, accessKey, secretKey, "edi-inbound", "ecgrid/", "us-east-1");
```

</TabItem>
<TabItem value="nodejs" label="Node.js">

```javascript
import soap from 'soap';
const client = await soap.createClientAsync('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL');
const [result] = await client.ParcelDownloadS3Async({
  SessionID: sessionId,
  ParcelID: 9876543,
  AccessKey: process.env.AWS_ACCESS_KEY,
  SecretKey: process.env.AWS_SECRET_KEY,
  Bucket: 'edi-inbound',
  Prefix: 'ecgrid/',
  Region: 'us-east-1',
});
console.log(result.ParcelDownloadS3Result);
```

</TabItem>
<TabItem value="python" label="Python">

```python
from zeep import Client
client = Client('https://os.ecgrid.io/v4.1/prod/ECGridOS.asmx?WSDL')
key = client.service.ParcelDownloadS3(
    SessionID=session_id, ParcelID=9876543,
    AccessKey=aws_key, SecretKey=aws_secret,
    Bucket='edi-inbound', Prefix='ecgrid/', Region='us-east-1')
print(key)
```

</TabItem>
</Tabs>

## REST Equivalent

See [Download Parcel](../../rest-api/parcels/download-parcel.md). The REST API returns parcel bytes directly; S3 staging must be handled by the caller.
