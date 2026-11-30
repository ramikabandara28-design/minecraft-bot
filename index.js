const mineflayer = require('mineflayer');
const express = require('express');

// --- 1. Express Server (Render එක Sleep වීම වැළැක්වීමට) ---
const app = express();
const PORT = process.env.PORT || 10000;

app.get('/', (req, res) => {
    res.send('Minecraft Bot is running and alive!');
});

app.listen(PORT, () => {
    console.log(`Web server is running on port ${PORT}`);
});

// --- 2. Mineflayer Bot Configuration ---
const bot = mineflayer.createBot({
    host: 'asmx.aternos.me', // ඔබේ Aternos සර්වර් ලිපිනය
    port: 25565,             // සාමාන්‍ය Minecraft පෝට් එක
    version: false,          // ඔටෝ වර්ෂන් ඩිடெක්ට් කිරීමට
    username: 'AternosKeeper' // බොට්ගේ නම
});

bot.on('spawn', () => {
    console.log("Bot successfully connected to Aternos!");
    
    // --- 3. Anti-AFK Loop (Aternos එකෙන් IDLE වී Kick වීම වැළැක්වීමට) ---
    // සෑම තත්පර 30කට වරක් පැනීම සහ පුංචි චලනයක් සිදු කිරීම
    setInterval(() => {
        bot.setControlState('jump', true);
        setTimeout(() => {
            bot.setControlState('jump', false);
        }, 500);
        
        // කැමරාව මඳක් හැරවීම
        const yaw = bot.entity.yaw + 0.5;
        bot.look(yaw, 0);
    }, 30000); // තත්පර 30
});

// බොට් විසන්ධි වුවහොත් නැවත සම්බන්ධ වීමට උත්සාහ කිරීම
bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 10 seconds...');
    setTimeout(() => {
        // නැවත කනෙක්ට් කිරීමට අවශ්‍ය නම් හෝ ස්ක්‍රිප්ට් එක රීස්ටාර්ට් වීමට හැරීමට
    }, 10000);
});

bot.on('error', (err) => {
    console.log('Bot error:', err);
});
