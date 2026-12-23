#!/usr/bin/env bash
set -euo pipefail

: "${QGO_API_KEY:?Set QGO_API_KEY environment variable first}"

curl https://api.qgo.one/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${QGO_API_KEY}" \
  -d '{
    "model": "qgo-liquid",
    "messages": [
      { "role": "user", "content": "Put together the report on the March export." }
    ]
  }'
