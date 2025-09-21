# 🤖 Frankenstein AI — Build-A-Bot Workshop

> An educational web game teaching AI literacy to Years 7-10 through hands-on experimentation

![Frankenstein AI Preview](public/demo_assets/preview.gif)

🎮 **[Play the Demo](https://frankenstein-ai.vercel.app)** | 📹 **[Watch Video Demo](https://youtube.com/watch?v=demo)** | 📚 **[Teacher Guide](docs/teacher_guide.pdf)**

## 🎯 Overview

Frankenstein AI is an interactive educational game where students learn about artificial intelligence by building, breaking, and fixing their own AI bots. Through playful experimentation, students discover how AI works and why it fails - covering concepts like bias, hallucination, overfitting, and more.

### Key Features

- 🔧 **Build**: Assemble AI bots using visual components (datasets, algorithms, features)
- 🧪 **Test**: Run bots through real-world missions to see their behavior
- 📊 **Explain**: Understand failures through kid-friendly visualizations
- 🏆 **Learn**: Earn badges while mastering AI concepts
- 🛡️ **Safe**: No free-text input, deterministic simulations, age-appropriate content

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm 8+
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/frankenstein-ai.git
cd frankenstein-ai

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to start playing!

### Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/frankenstein-ai)

## 🎓 Educational Objectives

### Core Learning Goals

1. **Data → Algorithm → Prediction Pipeline**: Hands-on understanding of AI workflow
2. **Bias Recognition**: How unbalanced datasets create biased AI
3. **Overfitting vs. Underfitting**: Model complexity trade-offs
4. **Hallucination**: Why AI makes things up with high randomness
5. **Explainability**: Understanding AI decisions through visualizations
6. **Responsible AI**: Importance of safety features and human oversight

### Curriculum Alignment

- **Years 7-10** Digital Technologies curriculum
- **45-minute** lesson plans included
- **No coding required** - visual interface
- **Progressive difficulty** - from easy to challenging missions

## 🎮 How to Play

### 1. Build Your Bot
- Choose a dataset (balanced, biased, noisy, or rich)
- Adjust model complexity (1-10 scale)
- Set temperature (randomness level)
- Select features (age, color, context, background)
- Toggle safety features

### 2. Test in Missions
- Cat Breed Classifier
- School Subject Helper
- Book Recommender
- Weather Predictor
- Emoji Emotion Detector

### 3. Learn from Failures
- Visual confusion matrices
- Plain-English explanations
- Quick-fix recommendations
- Retry with improvements

### 4. Earn Badges
- 🔍 Debug Detective
- ⚖️ Bias Buster
- 👻 Hallucination Hunter
- 🛡️ Safety First
- 🏆 Perfect Builder

## 🏗️ Technical Architecture

### Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS, Framer Motion
- **State**: Zustand
- **AI Simulation**: Deterministic JavaScript engine (no real ML)
- **Deployment**: Vercel
- **Testing**: Jest, React Testing Library

### Project Structure

```
frankenstein-ai/
├── src/
│   ├── components/      # React components
│   ├── lib/            # Game engine & logic
│   ├── pages/          # Next.js pages
│   ├── hooks/          # Custom React hooks
│   └── types/          # TypeScript types
├── data/               # Datasets & missions
├── public/             # Static assets
├── docs/               # Documentation
└── tests/              # Test files
```

### Key Components

- **Game Engine** (`lib/gameEngine.ts`): Deterministic AI simulation
- **Explainers** (`lib/explainers.ts`): Error analysis and visualizations
- **Build Panel**: Dataset selection, parameter tuning
- **Sandbox**: Mission execution and visualization
- **Explain Panel**: Error analysis and recommendations

## 🛡️ Safety & Privacy

### Child Safety Features

- ✅ No free-text input to prevent inappropriate content
- ✅ Deterministic simulations (no real AI APIs)
- ✅ Age-appropriate language and examples
- ✅ No personal data collection
- ✅ Content filtering on all outputs
- ✅ Teacher supervision tools

### Accessibility

- ⌨️ Full keyboard navigation
- 🎯 ARIA labels and roles
- 📊 High contrast mode support
- 🔤 Clear, readable fonts
- 📱 Mobile responsive design

## 👩‍🏫 For Educators

### Lesson Plans

1. **Starter (15 min)**: Introduction to AI concepts
2. **Intermediate (30 min)**: Building and testing bots
3. **Advanced (45 min)**: Debugging and improving AI

### Teacher Mode Features

- Lock parameters for guided lessons
- Pre-built lesson configurations
- Student progress tracking (no PII)
- Printable worksheets
- Assessment rubrics

### Learning Outcomes

Students will be able to:
- Explain how AI systems learn from data
- Identify common AI failures and their causes
- Make informed decisions about AI system design
- Understand the importance of diverse, quality data
- Recognize the need for human oversight in AI

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Setup

```bash
# Run tests
npm test

# Type checking
npm run type-check

# Linting
npm run lint

# Format code
npm run format
```

### Commit Convention

We use conventional commits:
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation updates
- `test:` Test additions/changes
- `refactor:` Code refactoring

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Professor Patchwork mascot designed by [Designer Name]
- Educational content reviewed by [Organization]
- Inspired by [Related Projects]

## 📞 Contact & Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/frankenstein-ai/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/frankenstein-ai/discussions)
- **Email**: frankenstein-ai@example.com

---

Built with ❤️ for the next generation of AI-literate students


