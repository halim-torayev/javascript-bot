const {Telegraf} = require('telegraf');

const bot = new Telegraf('8036797038:AAHw89i44kIfLulTTZbMzFlG2DgXuDen2pA');

bot.start((ctx) => {
    ctx.reply('Hello! I am your bot!');
});

bot.command('help', (ctx) => {
    ctx.reply('Just send me any message!');
});

bot.on('text', (ctx) => {
    ctx.reply('You said: ' + ctx.message.text);
});

bot.launch();
console.log('bot is active from terminal!');