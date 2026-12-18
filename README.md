# ComputeLess 🌱

**Use AI smarter. Reduce unnecessary compute.**

ComputeLess is an AI-powered productivity and efficiency platform designed to encourage more mindful, effective and resource-conscious AI usage.

It combines AI assistance, research capabilities, usage insights and gamified challenges to help users work smarter while exploring more efficient AI workflows.

## ✨ Features

- **AI Assistant:** Interact with an AI-powered assistant for everyday tasks and productivity.
- **AI Research:** Leverage research capabilities to help gather information for tasks.
- **Insights Dashboard:** Explore productivity and efficiency insights.
- **Efficiency Challenges:** Complete challenges designed to encourage mindful AI usage.
- **Achievements:** Track progress through achievements.
- **State Persistence:** Persist supported application state using Supabase.
- **Solana Integration:** Includes a wallet-related integration.
- **Pollar Integration:** Includes Pollar-related functionality.
- **Usage Tracking:** Track successful AI requests locally, with token counts and insights presented as estimates rather than measured provider-wide usage.

## 🛠️ Tech Stack

- React
- Vite
- Node.js
- Express
- Google Gemini
- Firecrawl
- Supabase
- Solana
- Pollar

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- API credentials for the integrations you intend to use

### Installation

Clone the repository:

```bash
git clone https://github.com/itsjaneossai/ComputeLess.git
cd ComputeLess
npm install
```

### Frontend configuration

Create a `.env` file in the project root and configure the frontend environment variables:

```env
VITE_API_BASE_URL=http://localhost:3001
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_POLLAR_KEY=your_pollar_key
```

### Backend configuration

Navigate to the server directory:

```bash
cd server
npm install
```

Configure the backend environment variables required by the server, including the Gemini and Firecrawl API keys.

Never commit secret API keys or private credentials.

### Running the application

Start the backend from the server directory using the startup command defined in its `package.json`.

Start the frontend from the project root:

```bash
npm run dev
```

The frontend and backend must be running and properly configured for AI functionality.

## 🌍 Deployment

- Frontend: Vercel
- Backend: Render
- Database and persistence: Supabase

Deployment requires the appropriate environment variables and service configuration.

## ♻️ Sustainability

ComputeLess explores more efficient AI workflows and encourages users to avoid unnecessary repetitive requests.

Any energy, carbon or compute impact metrics presented by the application should be interpreted according to their underlying measurement methodology. Modelled or estimated impact is not the same as directly measured energy consumption.

## 🔐 Security

- Never commit `.env` files.
- Keep backend API secrets on the server.
- Use environment variables for sensitive credentials.
- Review integration permissions before deployment.

## 📄 License

This project is licensed under the MIT License. See `LICENSE` for details.

## 💡 Project Goal

ComputeLess aims to make AI productivity more intentional, efficient and sustainability-conscious.

Built for a hackathon.


## 🧩 Codegeist 2026 Forge app

The Forge implementation lives in [`forge/`](forge/README.md). It is a separate Jira Cloud app with an issue-context review panel and a Rovo agent for identifying possible repeated work from Jira issue data.

See [Forge setup and testing instructions](forge/README.md). The original Vite application remains available and is not required to run the Forge app.
