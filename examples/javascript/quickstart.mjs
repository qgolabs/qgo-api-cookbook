import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://api.qgo.one/v1",
  apiKey: process.env.QGO_API_KEY,
});

const response = await client.chat.completions.create({
  model: "qgo-liquid",
  messages: [
    { role: "user", content: "Put together a structured summary of Q1 contract obligations." },
  ],
});

console.log(response.choices[0].message.content);
