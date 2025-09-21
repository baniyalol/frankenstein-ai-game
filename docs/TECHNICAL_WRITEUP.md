# Frankenstein AI - Technical Writeup

## Executive Summary

Frankenstein AI is an educational web game designed to teach AI literacy to Years 7-10 students through interactive experimentation. Students build AI bots by selecting datasets, adjusting parameters, and observing real-time failures like bias, hallucination, and overfitting. The game uses deterministic simulations rather than actual machine learning models to ensure safety, reproducibility, and age-appropriate content.

**Key Innovations:**
- No free-text input ensures child safety
- Deterministic AI simulation provides consistent learning experiences
- Visual explainability makes complex concepts accessible
- Progressive difficulty adapts to student understanding

## Learning Objectives & Pedagogy

### Core AI Literacy Concepts

1. **Data → Algorithm → Prediction Pipeline**
   - Students physically assemble components to understand AI workflow
   - Visual representation reinforces mental models

2. **Bias Recognition**
   - Unbalanced datasets produce visibly biased outputs
   - Real-world implications demonstrated through relatable examples

3. **Overfitting vs. Underfitting**
   - Interactive sliders show immediate impact of model complexity
   - Visual feedback demonstrates memorization vs. generalization

4. **Hallucination**
   - Temperature control shows randomness effects
   - Students learn why AI "makes things up"

5. **Explainability**
   - Confusion matrices simplified for young learners
   - Plain-English explanations for every error

6. **Responsible AI**
   - Safety toggle demonstrates human oversight importance
   - Ethical considerations woven throughout gameplay

### Pedagogical Approach

- **Constructivist Learning**: Students build understanding through experimentation
- **Immediate Feedback**: Real-time visualization of AI behavior
- **Scaffolded Difficulty**: Progressive missions from easy to challenging
- **Gamification**: Badges and scores motivate continued exploration

## Architecture Overview

```
┌─────────────────┐     ┌──────────────────┐     ┌────────────────┐
│   Frontend      │     │  Game Engine     │     │    Assets      │
│   Next.js +     │────▶│  Deterministic   │────▶│  Sprites +     │
│   React + TS    │     │  Simulation      │     │  Animations    │
└─────────────────┘     └──────────────────┘     └────────────────┘
        │                        │                         │
        ▼                        ▼                         ▼
┌─────────────────┐     ┌──────────────────┐     ┌────────────────┐
│  State Mgmt     │     │   Explainers     │     │   Datasets     │
│   Zustand       │     │  Rule-based      │     │  JSON/CSV      │
└─────────────────┘     └──────────────────┘     └────────────────┘
```

### Frontend Architecture

- **Next.js 14**: Server-side rendering for performance
- **React 18**: Component-based UI with hooks
- **TypeScript**: Type safety and better developer experience
- **Tailwind CSS**: Utility-first styling with custom design system
- **Framer Motion**: Smooth animations for engagement

### Game Engine Design

The deterministic game engine (`lib/gameEngine.ts`) simulates AI behavior without actual ML:

```typescript
// Simplified accuracy calculation
baseAccuracy = 0.2 + 
  dataset.quality * 0.6 + 
  (modelComplexity / 10) * 0.1 - 
  dataset.noise * 0.15

// Error mode probabilities
hallucinationProb = temperature * 0.5 + missingFeatures * 0.3
biasProb = dataset.skew * 0.7 + (1 - dataset.diversity) * 0.3
overfitProb = sigmoid((complexity - log(datasetSize)) * 5)
```

### State Management

Zustand provides simple, performant state management:
- Global game state (stage, score, badges)
- Bot configuration (dataset, parameters, features)
- Simulation results and history
- Automatic badge detection

## How Generative AI is Used (Safety First)

**Important**: The game does NOT use actual generative AI during gameplay.

### Design Principles

1. **No Free Text Input**: All interactions use pre-defined choices
2. **Deterministic Outputs**: Reproducible results for consistent learning
3. **Controlled Content**: All text/images pre-generated and vetted

### If LLMs Were Used (Backend Only)

For future enhancements, LLMs could generate:
- Additional mission scenarios (vetted before inclusion)
- Varied explanation text (templated and sanitized)
- New dataset examples (reviewed by educators)

Implementation would require:
- Backend-only API calls
- Strict prompt templates
- Output sanitization
- Human review before deployment

## Datasets: Sources & Generation

### Dataset Types

1. **Balanced Dataset**
   - Size: 1000 examples
   - Diversity: 90%
   - Noise: 10%
   - Represents ideal training data

2. **Small & Biased**
   - Size: 100 examples
   - Diversity: 30%
   - Skew: 70%
   - Demonstrates bias effects

3. **Noisy Dataset**
   - Size: 500 examples
   - Noise: 50%
   - Shows data quality importance

4. **Rich Dataset**
   - Size: 5000 examples
   - Diversity: 95%
   - Best performance potential

### Generation Method

Datasets are synthetic, created using:
```python
# scripts/generate_demo_data.py
def generate_dataset(type, size, diversity, noise):
    # Create distribution based on parameters
    # Add controlled noise
    # Ensure age-appropriate content
    # Export as JSON
```

## Safety & Child Protection

### Content Safety

1. **No User-Generated Content**
   - All text pre-defined
   - No chat or comment features
   - No external API calls with user input

2. **Age-Appropriate Examples**
   - School subjects (math, science, literature)
   - Animals and nature
   - Weather patterns
   - Emoji emotions

3. **Content Filtering**
   - All outputs from fixed pool
   - No possibility of inappropriate content
   - Teacher-reviewed mission sets

### Privacy Protection

1. **No Personal Data Collection**
   - No login required
   - No tracking cookies
   - No analytics with PII

2. **Local Storage Only**
   - Game progress in browser
   - No cloud sync
   - Clear data option

### Teacher Controls

1. **Locked Parameters**
   - Teachers can preset configurations
   - Guided lesson modes
   - Restricted mission sets

2. **Monitoring Features**
   - Class progress overview
   - No individual student data
   - Aggregate performance only

## Accessibility Compliance

### WCAG 2.1 Level AA Compliance

✅ **Perceivable**
- Alt text for all images
- Color not sole information carrier
- Sufficient contrast ratios (4.5:1 minimum)
- Readable fonts (Inter, Poppins)

✅ **Operable**
- Full keyboard navigation
- No time limits
- No flashing content
- Clear focus indicators

✅ **Understandable**
- Consistent navigation
- Clear labels and instructions
- Error identification and suggestions
- Grade-appropriate language

✅ **Robust**
- Semantic HTML
- ARIA labels where needed
- Works with screen readers
- Mobile responsive

### Testing Tools

- axe DevTools for automated testing
- Manual keyboard navigation testing
- Screen reader testing (NVDA, JAWS)
- Color contrast analyzers

## Testing & Quality Assurance

### Test Strategy

1. **Unit Tests** (Jest + React Testing Library)
   - Game engine logic
   - Component behavior
   - State management

2. **Integration Tests**
   - User flows
   - Mission completion
   - Error handling

3. **Accessibility Tests**
   - Automated axe-core
   - Manual screen reader
   - Keyboard navigation

4. **Performance Tests**
   - Lighthouse scores
   - Bundle size monitoring
   - Load time optimization

### CI/CD Pipeline

```yaml
# GitHub Actions workflow
- Type checking (TypeScript)
- Linting (ESLint)
- Unit tests with coverage
- Build verification
- Security audit
- Deployment to Vercel
```

## Deployment & Infrastructure

### Hosting

- **Vercel**: Optimized Next.js hosting
- **CDN**: Global edge network
- **SSL**: Automatic HTTPS

### Performance Optimizations

1. **Code Splitting**: Dynamic imports for large components
2. **Image Optimization**: Next.js Image component
3. **Static Generation**: Pre-rendered pages where possible
4. **Bundle Optimization**: Tree shaking, minification

### Monitoring

- **Error Tracking**: Sentry integration (no PII)
- **Performance**: Web Vitals monitoring
- **Uptime**: StatusPage integration

## Future Work & Extensions

### Planned Features

1. **Expanded Mission Library**
   - Subject-specific missions
   - Real-world scenarios
   - Student-created challenges

2. **Collaborative Mode**
   - Team bot building
   - Peer review features
   - Class competitions

3. **Advanced Concepts**
   - Neural network visualization
   - Transfer learning demos
   - Adversarial examples

4. **Teacher Dashboard**
   - Lesson planning tools
   - Progress tracking
   - Custom mission builder

### Research Opportunities

1. **Learning Effectiveness Studies**
   - Pre/post assessments
   - Concept retention testing
   - Engagement metrics

2. **Curriculum Integration**
   - Alignment with standards
   - Cross-curricular connections
   - Professional development

## Links & Resources

- **Demo**: [https://frankenstein-ai.vercel.app](https://frankenstein-ai.vercel.app)
- **Repository**: [https://github.com/yourusername/frankenstein-ai](https://github.com/yourusername/frankenstein-ai)
- **Video Demo**: [https://youtube.com/watch?v=demo](https://youtube.com/watch?v=demo)
- **Teacher Guide**: [/docs/teacher_guide.pdf](/docs/teacher_guide.pdf)
- **Lesson Plans**: [/docs/lessons/](/docs/lessons/)

## Conclusion

Frankenstein AI demonstrates that complex AI concepts can be taught effectively to young students through careful design, visual learning, and interactive experimentation. By prioritizing safety, accessibility, and pedagogical effectiveness, we've created a tool that empowers the next generation to understand and shape AI technology responsibly.

The deterministic simulation approach ensures consistent, safe learning experiences while maintaining the excitement of discovery. Teachers can confidently use this tool knowing that content is appropriate and learning objectives are met.

We believe this approach to AI education—hands-on, visual, and failure-positive—will help create more informed and thoughtful future AI practitioners and users.


