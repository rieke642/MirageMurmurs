const functions = require("firebase-functions");
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();

const corsOptions = {
  origin: "*",
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false,
};


app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

app.use(express.json());

const OPENAI_API_KEY =
  "...";


app.post("/generate-image", async (req, res) => {
  try {
    const response = await axios.post(
        "https://api.openai.com/v1/images/generations",
        {
          model: "dall-e-3",
          prompt: req.body.prompt || "A futuristic city at sunset",
          n: 1,
          size: "1024x1024",
        },
        {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${OPENAI_API_KEY}`,
          },
        },
    );

    res.set({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Vary": "Origin",
    });
    res.json({imageUrl: response.data.data[0].url});
  } catch (error) {
    console.error("OpenAI Error:", error.response?.data || error.message);
    res.status(500).json({error: "Image generation failed"});
  }
});

app.get("/proxy-image", async (req, res) => {
  try {
    const imageUrl = req.query.url;
    if (!imageUrl) {
      return res.status(400).json({error: "Keine Bild-URL angegeben"});
    }

    const response = await axios.get(imageUrl, {
      responseType: "arraybuffer",
    });

    res.set({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Vary": "Origin",
      "Content-Type": response.headers["content-type"],
    });

    res.send(Buffer.from(response.data));
  } catch (error) {
    console.error("Proxy Error:", error.message);
    res.status(500).json({error: "Image proxy failed"});
  }
});


exports.api = functions.https.onRequest(app);
