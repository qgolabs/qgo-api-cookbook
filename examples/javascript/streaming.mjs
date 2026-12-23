import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.qgo.one/v1",
  apiKey: process.env.QGO_API_KEY,
});

const stream = await client.chat.completions.create({
  model: "qgo-ultra",
  messages: [
    { role: "user", content: "Review this architecture plan for concurrency bottlenecks." },
  ],
  stream: true,
});

for await (const chunk of stream) {
  const delta = chunk.choices[0]?.delta?.content;
  if (delta) process.stdout.write(delta);
}
process.stdout.write("\n");
