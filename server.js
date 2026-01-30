import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: "YOUR_OPENAI_API_KEY"
});

app.post("/chat", async (req, res) => {
  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You are an AI assistant helping users understand Iron Lady programs and learning journey."
      },
      { role: "user", content: req.body.message }
    ]
  });

  res.json({ reply: completion.choices[0].message.content });
});

app.listen(5000, () => console.log("Server running on port 5000"));
