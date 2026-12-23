# QGO API Cookbook — OpenAI-Compatible API Examples

Official developer quickstart and migration examples for the **QGO API Platform** ([`https://qgo.one/api/`](https://qgo.one/api/)).

QGO models speak the standard **OpenAI API protocol**: the same endpoint paths, request fields, streaming SSE format, and official Python / JavaScript SDKs. Migrating an existing OpenAI integration requires changing only two lines (`baseURL` and `apiKey`).

---

## Quick Migration (2 Lines)

### JavaScript / TypeScript (`openai` npm package)

```javascript
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.qgo.one/v1",
  apiKey: process.env.QGO_API_KEY,
});

const response = await client.chat.completions.create({
  model: "qgo-liquid",
  messages: [{ role: "user", content: "Put together the report on the March export." }],
});

console.log(response.choices[0].message.content);
```

### Python (`openai` PyPI package)

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.qgo.one/v1",
    api_key=os.environ["QGO_API_KEY"],
)

response = client.chat.completions.create(
    model="qgo-liquid",
    messages=[{"role": "user", "content": "Put together the report on the March export."}],
)

print(response.choices[0].message.content)
```

---

## Models & Published Token Pricing (per 1M Tokens)

All three models accept text, image, audio, and video inputs and share QGO's zero-training data privacy commitment ([Privacy Policy](https://qgo.one/privacy/)).

| Model ID | Tier & Specialization | Additional Output Capabilities | Input (per 1M tokens) | Output (per 1M tokens) |
| :--- | :--- | :--- | ---: | ---: |
| `qgo-bro` | **B.R.O.** — Fast everyday conversational & multimodal model | Speech synthesis (`/v1/audio/speech`) | `$0.62` | `$4.00` |
| `qgo-liquid` | **Liquid** — Workhorse model for documents, contracts, exports & structured reports | Audio translation & image editing | `$0.85` | `$7.50` |
| `qgo-ultra` | **Ultra** — Flagship deep-reasoning & large-codebase analysis model | Audio translation & image editing | `$1.10` | `$11.00` |

---

## Endpoint Compatibility Matrix

| Endpoint | Status | Notes |
| :--- | :--- | :--- |
| `POST /v1/chat/completions` | Supported | Full streaming (`stream: true`) & multimodal support |
| `POST /v1/completions` | Supported | Legacy text completions |
| `GET /v1/models` | Supported | Lists available model identifiers |
| `POST /v1/embeddings` | Supported | Vector embeddings |
| `POST /v1/batch` | Supported | Asynchronous batch jobs |
| `POST /v1/audio/speech` | Supported (`qgo-bro`) | Speech synthesis |
| `POST /v1/audio/translations` | Supported (`qgo-liquid`, `qgo-ultra`) | Audio translation |
| `POST /v1/images/edits` | Supported (`qgo-liquid`, `qgo-ultra`) | Natural-language image edits |
| `POST /v1/fine-tuning` | Not supported | Proprietary DMI architecture is not fine-tuned via public API |
| `POST /v1/moderations` | Not supported | — |

---

## Repository Structure

- [`examples/python/`](./examples/python/) — Synchronous & streaming examples using the official `openai` Python SDK
- [`examples/javascript/`](./examples/javascript/) — Synchronous & streaming ESM examples using the official `openai` Node.js SDK
- [`examples/curl/`](./examples/curl/) — Raw HTTP `curl` requests

## Documentation & Links

- **Full API Documentation:** [https://qgo.one/api/](https://qgo.one/api/)
- **DMI Architecture & Benchmarks:** [https://qgo.one/research/](https://qgo.one/research/)
- **Support & Enterprise Access:** [https://qgo.one/contact/](https://qgo.one/contact/)
