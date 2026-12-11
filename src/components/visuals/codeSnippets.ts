export const curlCode = `curl -X POST https://api.skytelservices.com/v1/calls \
  -H "Authorization: Bearer ***" \
  -H "Content-Type: application/json" \
  -d '{
    "from": "+155****4567",
    "to": "+442****5678",
    "route": "premium"
  }'`;

export const nodeCode = `import SkyTel from '@skytel/sdk';

const client = new SkyTel({ apiKey: '***' });

const call = await client.calls.create({
  from: '+155****4567',
  to: '+442****5678',
  route: 'premium',
});

console.log(call.id);`;

export const pythonCode = `from skytel import SkyTel
import os

client = SkyTel(api_key=os.environ["SKYTEL_API_KEY"])

call = client.calls.create(
    from_="+155****4567",
    to="+442****5678",
    route="premium",
)

print(call.id)`;

export const whatsappCode = `curl -X POST https://api.skytelservices.com/v1/messages/whatsapp \
  -H "Authorization: Bearer ***" \
  -H "Content-Type: application/json" \
  -d '{
    "from": "+155****4567",
    "to": "+442****5678",
    "template": {
      "name": "order_confirmation",
      "language": "en",
      "components": [
        { "type": "body", "parameters": [
          { "type": "text", "text": "ORD-12345" },
          { "type": "text", "text": "$89.99" }
        ]}
      ]
    }
  }'`;

export const snippets = { curl: curlCode, node: nodeCode, python: pythonCode, whatsapp: whatsappCode };