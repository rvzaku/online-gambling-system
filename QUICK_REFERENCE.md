# Quick Reference Guide - Blackjack Casino Project

**Made by Atharv Motghare (23/SE/41) & Arman Khan (23/SE/33)**

## 📚 Documentation Files

1. **README.md** - Project overview, setup, features
2. **TECHNICAL_DOCUMENTATION.md** - Complete code explanation (for professors/exams)
3. **METRICS.md** - Software quality metrics documentation
4. **SQA_ACTIVITIES.md** - Software Quality Assurance activities table
5. **QUICK_REFERENCE.md** - This file (quick overview)

## 🎯 Key Concepts to Remember

### TypeScript Types
- **Union Types**: `'♠' | '♥' | '♦' | '♣'` - Restricts values
- **Type Aliases**: `type Hand = Card[]` - Creates readable types
- **Type-only Imports**: `import type { Card }` - For verbatimModuleSyntax

### React Patterns
- **useState**: State management
- **useEffect**: Side effects (API calls, timers, localStorage)
- **useMemo**: Memoize expensive computations
- **Props**: Data passed down (parent → child)
- **Callbacks**: Functions passed up (child → parent)

### Game Logic
- **Fisher–Yates Shuffle**: O(n) random shuffle algorithm
- **Hand Value**: Aces count as 11, reduce to 1 if bust
- **Dealer AI**: Hit on < 17, stand on ≥ 17
- **Settlement**: Blackjack > Regular 21 > Bust > Comparison

### State Management
- **State Owner**: App component owns all state
- **Inverse Data Flow**: Children update parent via callbacks
- **Immutable Updates**: Always create new arrays/objects
- **Functional Updates**: `setState((prev) => prev + 1)` for latest state

## 🎓 Common Professor Questions

### Q: "Explain the shuffle algorithm"
**A**: Fisher–Yates shuffle, O(n) time, uniform distribution. Iterates backwards, swaps each element with random element from unshuffled portion.

### Q: "How does state management work?"
**A**: App component owns state via useState hooks. Children receive state via props, update via callbacks. Immutable updates ensure React detects changes.

### Q: "What are Halstead metrics?"
**A**: Measure code complexity using operators (keywords, punctuation) and operands (variables, constants). Formulas: Volume = N × log₂(n), Difficulty = (n1/2) × (N2/n2), Effort = Difficulty × Volume.

### Q: "Explain handValue() function"
**A**: First pass counts all cards (aces = 11). If total > 21 and aces exist, reduces by 10 per ace until ≤ 21 or no aces remain.

### Q: "Why use TypeScript?"
**A**: Type safety catches errors at compile-time, provides IntelliSense, makes code self-documenting, enables safe refactoring.

### Q: "What is useEffect cleanup?"
**A**: Cleanup function runs before next effect or unmount. Prevents memory leaks by canceling timers, unsubscribing events, clearing resources.

### Q: "Explain dealer AI"
**A**: Simple while loop: `while (handValue(dealer) < 17) { draw(shoe, dealer); }`. Dealer must hit on < 17, stand on ≥ 17.

### Q: "How does autoplay work?"
**A**: useEffect watches `outcome` state. When terminal outcome occurs, sets timeout to auto-reset and deal after 1.2 seconds. Cleanup cancels timeout.

## 📊 Metrics Summary

### Halstead Metrics
- **n1**: 48 (unique operators)
- **n2**: 382 (unique operands)
- **Volume**: 24,608.67 (program size)
- **Difficulty**: 85.57 (complexity)
- **Effort**: 2,105,780.34 (development effort)

### Information Flow
- **TotalFanIn**: 27 (calls received)
- **TotalFanOut**: 1063 (calls made)
- **AvgFanIn**: 1.59 (average calls received)
- **AvgFanOut**: 62.53 (average calls made)

### Live Variables
- **TotalLiveVariables**: 36 (unique variables)
- **AvgLiveVariablesPerFile**: 77.62 (usage per variable)

## 🔧 Code Structure

```
src/
├── types.ts              # TypeScript type definitions
├── game/
│   └── blackjack.ts     # Pure game logic functions
├── components/
│   ├── Table.tsx        # Casino table UI
│   ├── Controls.tsx     # Betting and action buttons
│   └── ErrorBoundary.tsx # Error handling
├── App.tsx              # Main component (state owner)
├── main.tsx             # Application entry point
└── styles.css           # Global styles
```

## 🎮 Game Flow

1. **Idle**: Place bets
2. **Deal**: Cards dealt, game starts
3. **Playing**: Player can Hit or Stand
4. **Settlement**: Outcome determined (win/loss/push)
5. **Autoplay**: Auto-starts next round (if enabled)

## 🧪 Testing Checklist

- ✅ Game logic functions work correctly
- ✅ State updates correctly
- ✅ UI components render correctly
- ✅ Error handling works
- ✅ Autoplay works
- ✅ Player name persists
- ✅ Credits update correctly
- ✅ All outcomes handled correctly

## 📝 Key Algorithms

### Fisher–Yates Shuffle
```typescript
for (let i = cards.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [cards[i], cards[j]] = [cards[j], cards[i]];
}
```

### Hand Value Calculation
```typescript
let total = 0, aces = 0;
// Count all cards (aces = 11)
for (const card of hand) {
  if (card.rank === 'A') { aces++; total += 11; }
  else if (['K', 'Q', 'J'].includes(card.rank)) total += 10;
  else total += Number(card.rank);
}
// Reduce aces if bust
while (total > 21 && aces > 0) {
  total -= 10; aces--;
}
```

### Dealer AI
```typescript
while (handValue(dealer) < 17) {
  draw(shoe, dealer);
}
```

## 🚀 Quick Commands

```bash
# Install dependencies
cd frontend && npm install

# Run dev server
npm run dev

# Run metrics
npm run metrics

# Build for production
npm run build
```

## 📖 Study Tips

1. **Read TECHNICAL_DOCUMENTATION.md** - Complete code explanation
2. **Review SQA_ACTIVITIES.md** - Understand quality assurance
3. **Run metrics** - Understand software quality metrics
4. **Practice explaining** - Explain each component to yourself
5. **Review algorithms** - Understand shuffle, hand value, dealer AI
6. **Understand React** - Hooks, state, props, effects
7. **TypeScript concepts** - Union types, type aliases, type-only imports

## 🎯 Exam Preparation

1. ✅ Know all components and their purposes
2. ✅ Understand state management flow
3. ✅ Explain game logic algorithms
4. ✅ Understand React hooks (useState, useEffect, useMemo)
5. ✅ Explain TypeScript concepts (union types, type safety)
6. ✅ Understand metrics (Halstead, Information Flow, Live Variables)
7. ✅ Know SQA activities performed
8. ✅ Be able to explain any function in detail

---

**Good luck with your exam/viva! 🎓**

