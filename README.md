# Resumize.AI ⚡

### Zero-Prompt Resume Intelligence

Resumize.AI is a premium, AI-driven career companion designed to bridge the gap between your professional experience and your dream role. By leveraging a multi-model "AI Hiring Panel," it provides deep, grounded analysis of your resume with zero manual prompting required.

![Resumize.AI Banner](public/logo.png)

## ✨ Features

- **Zero-Prompt Analysis**: Simply upload your resume and select your target role. Our AI handles the rest.
- **AI Hiring Panel**: Convene a virtual committee of multiple LLMs (Llama 3.3, GPT, etc.) to evaluate your fit from different perspectives.
- **Evidence Grounding**: Every claim of competency is cross-referenced with your resume text, providing a transparency/integrity score for your profile.
- **Strategic Roadmap**: Receive a step-by-step guide on how to close skills gaps and level up for your target position.
- **Smart Rewrites**: AI-powered resume bullet optimisations that focus on impact and metrics, with detailed reasoning for every suggestion.
- **Career Path Mapping**: Discover transitional roles that leverage your existing transferable strengths.

## 🛠 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) with "Liquid Glass" aesthetics
- **AI Engine**: [Vercel AI SDK](https://sdk.vercel.ai/)
- **Models**: [Groq](https://groq.com/) (Llama 3.3), [OpenRouter](https://openrouter.ai/)
- **Parsing**: `pdf-parse` & `mammoth` (DOCX support)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- NPM / PNPM / Bun

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/prompt-wars.git
   cd prompt-wars
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env.local` file in the root directory and add your API keys:
   ```env
   GROQ_API_KEY=your_groq_key_here
   OPENROUTER_API_KEY=your_openrouter_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🎨 Design System

Resumize.AI uses a high-end "Liquid Glass" design system, featuring:
- **Dynamic Backgrounds**: Immersive video backgrounds with dark-mode overlays.
- **Glassmorphic Components**: Semi-transparent, blurred layers for a premium feel.
- **Micro-Animations**: Smooth transitions and pulse indicators for AI processing states.

## 📄 License

This project is licensed under the MIT License.

---
Made with ❤️ by [w3bxrj](https://github.com/w3bxrj)
