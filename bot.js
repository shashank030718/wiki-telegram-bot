const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

const BOT_TOKEN = "8697183143:AAGamVHKqf3jk2e3GOmrArSs7rNmvCbzB0Y";
const CHAT_ID = "-1003519974453";

const WIKI_API = "https://en.wikipedia.org/api/rest_v1/page/random/summary";

app.use(express.static("public"));

app.get("/send-wiki", async (req, res) => {

  try {

    const wiki = await axios.get(WIKI_API, {
      headers: { "User-Agent": "WikiTelegramBot/1.0" }
    });

    const title = wiki.data.title;
    const summary = wiki.data.extract;
    const url = wiki.data.content_urls.desktop.page;

    const message =
      `${title}\n\n${summary}\n\nRead more: ${url}`;

    const telegramURL =
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    await axios.post(telegramURL, {
      chat_id: CHAT_ID,
      text: message
    });

    res.json({ message: "Article sent to Telegram!" });

  } catch (error) {
    res.json({ error: error.message });
  }

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});