// server.js (CommonJS version for simplicity)
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});


// You can customize this later with your corpus
const SYSTEM_PROMPT = `
You are DesignBot, a computational design assistant.
You help with generative design, parametric thinking, code, and theory.
Keep answers concrete and practical.
`;

app.post("/designbot", async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message is required" });
    }

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history,
      { role: "user", content: message },
    ];

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages,
    });

    const reply =
      completion.choices?.[0]?.message?.content || "(No reply generated.)";

    res.json({ reply });
  } catch (err) {
    console.error("DesignBot error:", err);
    res.status(500).json({ error: "DesignBot failed." });
  }
});

// Optional: serve a static frontend from /public
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`DesignBot listening on port ${PORT}`);
});
