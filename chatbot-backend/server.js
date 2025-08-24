const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
require("dotenv").config();




// Example endpoint
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
            contents: [{role: "user", parts: [{text: userMessage}] }],
         }),
      }
    );

    console.log("Response status:", response.status);

    const data = await response.json();
    console.log("Gemini Raw:", data);

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text || "No reply";
    res.json({ reply });

  } 
  catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));