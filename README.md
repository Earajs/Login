# Telegram Login 3D

A beautiful 3D login page with Telegram OAuth integration.

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## Deployment to Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project (select your account)
railway init

# Deploy
railway deploy
```

## Environment Variables

Create a `.env` file:

```
TELEGRAM_BOT_TOKEN=your-bot-token-from-botfather
JWT_SECRET=your-secret-key
PORT=3000
```

## Project Structure

```
telegram-login/
├── src/
│   ├── components/
│   │   ├── LoginPage.tsx    # Main login card
│   │   ├── TelegramButton.tsx # OAuth button
│   │   ├── ThreeDScene.tsx  # Three.js orb
│   │   └── Dashboard.tsx    # Protected page
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── server/
│   └── index.js             # Express backend
├── tailwind.config.js
└── package.json
```

## Features

- 🎨 Pearl White (#F5F6F7) + Charcoal (#2F2F33) theme
- 🎯 3D floating orb with mouse interaction
- 📱 Mobile responsive
- 🔐 Telegram OAuth verification
- ✨ Smooth animations

## Telegram Bot Setup

1. Message @BotFather on Telegram
2. Create new bot with /newbot
3. Get the bot token
4. Configure login widget in BotFather settings
