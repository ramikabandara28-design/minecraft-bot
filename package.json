const mineflayer = require('mineflayer');
const express = require('express');
const http = require('http');

// 1. Render එක Sleep වීම වැළැක්වීමට පුංචි Express සර්වර් එකක්
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Minecraft Bot is Alive!');
});

app.listen(port, () => {
  console.log(`Web server is running on port ${port}`);
});

// 2. ඔබ ලබා දුන් Render URL එකට සෑම විනාඩි 10කට වරක්ම Ping යැවීම
const RENDER_URL = process.env.RENDER_EXTERNAL_URL || 'https://minecraft-bot-20c6.onrender.com';

setInterval(() => {
  http.get(RENDER_URL, (res) => {
    console.log(`Self-ping sent! Status code: ${res.statusCode}`);
  }).on('error', (err) => {
    console.error('Self-ping error:', err.message);
  });
}, 10 * 60 * 1000);

// 3. Aternos සර්වර් එකට Mineflayer බොට් සම්බන්ධ කිරීම
function createBot() {
  const bot = mineflayer.createBot({
    host: 'asmx.aternos.me', // ඔබේ Aternos සර්වර් ලිපිනය
    port: 25565,
    username: 'AternosKeeper' // සර්වර් එකට පෙනෙන බොට්ගේ නම
  });

  bot.on('spawn', () => {
    console.log('Bot successfully connected to Aternos!');
  });

  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 10 seconds...');
    setTimeout(createBot, 10000);
  });

  bot.on('error', (err) => {
    console.log('Bot error:', err);
  });
}

createBot();
