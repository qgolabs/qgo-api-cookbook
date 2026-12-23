import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.qgo.one/v1",
    api_key=os.environ["QGO_API_KEY"],
)

stream = client.chat.completions.create(
    model="qgo-ultra",
    messages=[
        {"role": "user", "content": "Review this architecture plan for concurrency bottlenecks."}
    ],
    stream=True,
)

for chunk in stream:
    delta = chunk.choices[0].delta.content
    if delta:
        print(delta, end="", flush=True)
print()
