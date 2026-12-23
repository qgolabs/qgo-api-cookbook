import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.qgo.one/v1",
    api_key=os.environ["QGO_API_KEY"],
)

response = client.chat.completions.create(
    model="qgo-liquid",
    messages=[
        {"role": "user", "content": "Put together a structured summary of Q1 contract obligations."}
    ],
)

print(response.choices[0].message.content)
