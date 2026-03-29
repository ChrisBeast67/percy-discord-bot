// Percy Discord Bot
// An AI bot that spawns subagents to handle tasks

require('dotenv').config();
const { Client, GatewayIntentBits, Events } = require('discord.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

const BOT_TOKEN = process.env.DISCORD_BOT_TOKEN;
const OWNER_ID = process.env.OWNER_ID; // Your Discord user ID

const activeSessions = new Map(); // userId -> session info

client.on('ready', () => {
    console.log(`✅ Percy Bot is online! Logged in as ${client.user.tag}`);
    client.user.setActivity('🤖 AI Assistant | !help');
});

client.on('messageCreate', async (message) => {
    // Ignore bots
    if (message.author.bot) return;
    
    const content = message.content.trim();
    
    // Handle commands
    if (content.startsWith('!')) {
        const command = content.slice(1).split(' ')[0].toLowerCase();
        const args = content.slice(1).split(' ').slice(1).join(' ');
        
        switch (command) {
            case 'help':
                message.reply(`**🤖 Percy Bot Commands**

• \`!ping\` - Check if bot is alive
• \`!ask <question>\` - Ask me anything
• \`!image <prompt>\` - Generate an image
• \`!code <request>\` - Write code for you
• \`!build <project>\` - Build a mini project

Just send a message without \`!\` and I'll respond directly!`);
                return;
                
            case 'ping':
                message.reply('🏓 Pong! I am alive!');
                return;
                
            case 'ask':
                if (!args) {
                    message.reply('❓ Please provide a question after !ask');
                    return;
                }
                message.reply(`🤖 Thinking about: "${args}"...`);
                // Will spawn subagent
                spawnAgent(message, `Answer this question: ${args}`, 'Answer the following question concisely: ' + args);
                return;
                
            case 'image':
                if (!args) {
                    message.reply('🖼️ Please provide an image description after !image');
                    return;
                }
                message.reply(`🎨 Generating image: "${args}"...`);
                // TODO: Implement image generation
                message.reply('⚠️ Image generation coming soon!');
                return;
                
            case 'code':
                if (!args) {
                    message.reply('💻 Please describe what code you need');
                    return;
                }
                message.reply(`🔧 Writing code for: "${args}"...`);
                spawnAgent(message, `Write code: ${args}`, `Write the requested code. Keep it simple and functional. Request: ${args}`);
                return;
                
            case 'build':
                if (!args) {
                    message.reply('🏗️ Please describe what you want to build');
                    return;
                }
                message.reply(`🔨 Building: "${args}"... This may take a minute!`);
                spawnAgent(message, `Build project: ${args}`, `Build a mini project as requested. ${args}`);
                return;
        }
    }
    
    // Regular message - respond directly with AI
    message.reply(`👋 You said: "${content}"\n\nI'll think about this and respond soon!`);
});

async function spawnAgent(message, taskDescription, prompt) {
    // This is a placeholder - in a real implementation,
    // this would spawn an OpenClaw subagent via the ACP protocol
    // For now, respond that the feature is coming
    
    setTimeout(() => {
        message.reply(`✅ Done! ${taskDescription}\n\n[This feature requires OpenClaw ACP integration]`);
    }, 2000);
}

client.login(BOT_TOKEN).catch(err => {
    console.error('❌ Failed to login:', err);
    process.exit(1);
});
