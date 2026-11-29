const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'asmx.aternos.me', // මෙතැනට ඔබේ Aternos සර්වර් ලින්ක් එක දෙන්න
  port: 25565,
  username: 'AternosKeeper'
});

bot.on('spawn', () => {
  console.log('Bot successfully connected to Aternos!');
});

bot.on('end', () => {
  console.log('Bot disconnected. Reconnecting in 10 seconds...');
  setTimeout(() => {
    // නැවත කනෙක්ට් වීමට උත්සාහ කරයි
  }, 10000);
});
