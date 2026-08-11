# 🧵 Re Thread - Circular Fashion Platform

**Re Thread** is a modern circular fashion web application designed to extend the lifespan of clothing through AI-powered garment scanning, local trading, custom upcycling with local fashion designers, and sustainable textile recycling.

![Re Thread Banner](public_html/assets/images/black_leather_jacket.jpg)

---

## 🌟 Key Features

- 📸 **AI Garment Scanner (NVIDIA Nemotron VL)**: Take or upload a photo of any clothing item. The AI model analyzes category, weave/material, condition, visible wear indicators, and recommends the best circular action (*Trade*, *Upcycle*, or *Recycle*).
- 🤝 **Peer-to-Peer Trade & Exchange**: Browse and trade clothes with local community members to keep quality garments alive.
- ✂️ **Designer Upcycling Hub**: Apply as a fashion designer or browse custom designers to upcycle existing clothing items into bespoke creations.
- ♻️ **Textile Recycling Stream**: Locate local collection points for end-of-life garments.
- 📊 **My Impact Metric Summary**: Track total points, items kept alive, CO2 saved, and water conserved.
- 🎨 **Threadmorphism Design System**: Clean, high-contrast, soft-bordered UI built with custom CSS design tokens.

---

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ES Modules), HTML5, Custom CSS (Threadmorphism Design System)
- **Backend API**: Node.js & Vercel Serverless Functions (`/api/analyze-image`)
- **AI Model**: NVIDIA `nemotron-nano-12b-v2-vl` hosted inference endpoint
- **Authentication**: Firebase Auth (Google & Email/Password)

---

## 🚀 Local Development Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yashveer-singh-speaks/rethread-webapp.git
   cd rethread-webapp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   NVIDIA_API_KEY=your_nvidia_api_key_here
   PORT=8123
   ```

4. **Start the local server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:8123` in your browser.

---

## ⚡ Deploying to Vercel

This repository is pre-configured for one-click deployment on [Vercel](https://vercel.com).

### Step-by-Step Deployment:

1. Import this GitHub repository (`rethread-webapp`) into Vercel.
2. In the **Environment Variables** section of the Vercel deployment screen, add:
   - **Key**: `NVIDIA_API_KEY`
   - **Value**: `nvapi-...` (your NVIDIA API key)
3. Click **Deploy**.

Vercel will automatically build the static frontend assets and deploy `/api/analyze-image` as a secure Serverless Function. The API key remains strictly server-side.

---

## 🔐 Security Notice

The NVIDIA API Key is stored exclusively in server-side environment variables (`process.env.NVIDIA_API_KEY`) and is **never** exposed to the client-side browser bundle.

---

## 📄 License

MIT License © 2026 Yashveer Singh
