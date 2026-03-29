# Percy Discord Bot 🤖

An AI-powered Discord bot that can help with tasks!

## Features

- 🤖 AI-powered responses
- 💻 Code writing
- 🎨 Image generation (coming soon)
- 🏗️ Mini project building (coming soon)

## Setup

### 1. Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Create a new application
3. Go to "Bot" in the left menu
4. Click "Reset Token" and copy your token
5. Enable "Message Content Intent" in the Bot settings

### 2. Install Dependencies

```bash
cd percy-discord-bot
npm install
```

### 3. Configure

Create a `.env` file:
```env
DISCORD_BOT_TOKEN=your_bot_token_here
OWNER_ID=your_discord_user_id
```

### 4. Run

```bash
npm start
```

## Commands

- `!help` - Show help
- `!ping` - Check if bot is alive
- `!ask <question>` - Ask a question
- `!code <request>` - Write code
- `!build <project>` - Build a project

## Inviting the Bot

1. Go to OAuth2 → URL Generator
2. Check "bot" scope
3. Check permissions: Send Messages, Read Message History
4. Use the generated URL to invite the bot

## Notes

This is a template bot that requires OpenClaw ACP integration for full AI functionality.
