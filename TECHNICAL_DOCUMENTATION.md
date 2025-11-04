# Complete Technical Documentation - Blackjack Casino Project

**Made by Atharv Motghare (23/SE/41) & Arman Khan (23/SE/33)**

## Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [TypeScript Types & Data Structures](#typescript-types--data-structures)
3. [Game Logic Engine](#game-logic-engine)
4. [React Components](#react-components)
5. [State Management](#state-management)
6. [React Hooks & Patterns](#react-hooks--patterns)
7. [UI/UX Implementation](#uiux-implementation)
8. [Metrics System](#metrics-system)
9. [SQA Activities](#sqa-activities)

---

## Architecture Overview

### Project Structure
```
onlineGamblingSystem/
├── frontend/              # React + TypeScript application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── game/          # Core game logic (pure functions)
│   │   ├── types.ts       # TypeScript type definitions
│   │   ├── App.tsx        # Main application component
│   │   ├── main.tsx       # Application entry point
│   │   └── styles.css     # Global styles
│   └── public/            # Static assets
└── metrics/               # Python-based software quality metrics
    ├── common.py          # File discovery & tokenization
    ├── halstead.py        # Halstead complexity metrics
    ├── information_flow.py # Information flow analysis
    ├── live_variables.py  # Live variable analysis
    └── main.py            # Metrics orchestrator
```

### Design Patterns Used

1. **Component-Based Architecture**: React's component model for UI
2. **Separation of Concerns**: Game logic separated from UI (`game/blackjack.ts`)
3. **Functional Programming**: Pure functions for game logic (no side effects)
4. **Type Safety**: TypeScript for compile-time type checking
5. **Error Boundaries**: React ErrorBoundary for graceful error handling
6. **Custom Hooks Pattern**: useEffect for side effects, useMemo for computations

---

## TypeScript Types & Data Structures

### File: `src/types.ts`

#### **Type Definitions**

```typescript
export type Suit = '♠' | '♥' | '♦' | '♣';
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';
```

**Explanation:**
- **Union Types**: `Suit` and `Rank` use TypeScript union types (string literals)
- **Purpose**: Restrict values to valid card suits and ranks
- **Why Union Types**: Prevents invalid values like `'Z'` for suits

**Example Usage:**
```typescript
const card: Card = { id: '1', suit: '♥', rank: 'A' }; // ✅ Valid
const invalid: Card = { id: '2', suit: 'Z', rank: 'A' }; // ❌ TypeScript error
```

#### **Card Interface**

```typescript
export type Card = {
  id: string;
  suit: Suit;
  rank: Rank;
};
```

**Properties:**
- `id`: Unique identifier (e.g., `"0-♥-A-xyz123"`)
- `suit`: One of four suits (union type)
- `rank`: One of 13 ranks (union type)

**Why `id`?**
- React requires keys for list items
- Enables tracking individual cards across renders

#### **Hand Type**

```typescript
export type Hand = Card[];
```

**Explanation:**
- **Type Alias**: `Hand` is an alias for `Card[]` (array of cards)
- **Purpose**: Represents a player's or dealer's hand
- **Benefits**: More readable than `Card[]` in function signatures

#### **RoundOutcome Union Type**

```typescript
export type RoundOutcome = 
  | 'idle' 
  | 'playing' 
  | 'player_bust' 
  | 'dealer_bust' 
  | 'player_blackjack' 
  | 'dealer_blackjack' 
  | 'player_win' 
  | 'dealer_win' 
  | 'push';
```

**Explanation:**
- **State Machine**: Represents all possible game states
- **Finite States**: Exactly 9 possible outcomes
- **Type Safety**: Prevents invalid state values

**State Transitions:**
```
idle → playing → (player_bust | dealer_bust | player_win | dealer_win | push)
```

---

## Game Logic Engine

### File: `src/game/blackjack.ts`

This file contains **pure functions** (no side effects, deterministic outputs).

#### **1. Constants**

```typescript
const SUITS: Suit[] = ['♠', '♥', '♦', '♣'];
const RANKS: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
```

**Why Arrays?**
- Iterable for deck generation
- Order matters for consistency

#### **2. createShuffledShoe()**

```typescript
export function createShuffledShoe(decks: number = 4): Card[]
```

**Purpose**: Creates a shuffled deck (shoe) of cards

**Algorithm:**
1. **Nested Loops**: Outer loop for decks, inner loops for suits/ranks
2. **Card Generation**: Creates unique cards with random IDs
3. **Fisher–Yates Shuffle**: Ensures uniform random distribution

**Fisher–Yates Shuffle Explained:**
```typescript
for (let i = cards.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));  // Random index 0 to i
  [cards[i], cards[j]] = [cards[j], cards[i]];     // Swap elements
}
```

**Why This Shuffle?**
- **O(n) time complexity**: Efficient
- **Uniform distribution**: Each permutation equally likely
- **In-place**: No extra memory needed

**Time Complexity**: O(n) where n = number of cards
**Space Complexity**: O(n)

#### **3. dealInitialHands()**

```typescript
export function dealInitialHands(shoe: Card[]): DealResult
```

**Purpose**: Deals initial 2 cards to player and dealer

**Dealing Pattern:**
```
1. Player card 1
2. Dealer card 1 (face up)
3. Player card 2
4. Dealer card 2 (face down - hole card)
```

**Return Type:**
```typescript
type DealResult = {
  shoe: Card[];    // Remaining cards
  player: Hand;    // Player's 2 cards
  dealer: Hand;    // Dealer's 2 cards
};
```

**Mutation Note**: Modifies `shoe` array (pops cards)

#### **4. draw()**

```typescript
export function draw(shoe: Card[], hand: Hand): void
```

**Purpose**: Draws one card from shoe and adds to hand

**Side Effects**: 
- Mutates `shoe` (removes card)
- Mutates `hand` (adds card)

**Why `void`?** Function modifies parameters, doesn't return value

#### **5. handValue()** ⭐ **CRITICAL FUNCTION**

```typescript
export function handValue(hand: Hand): number
```

**Purpose**: Calculates hand value following blackjack rules

**Algorithm:**
1. **First Pass**: Count all cards
   - Aces = 11
   - Face cards (J, Q, K) = 10
   - Number cards = their value
2. **Ace Adjustment**: If total > 21 and aces exist, reduce by 10 per ace

**Example:**
```typescript
// Hand: [A, A, 9]
// Step 1: 11 + 11 + 9 = 31
// Step 2: 31 > 21, reduce by 10 → 21
// Step 3: 21 > 21, reduce by 10 → 11 ✅
// Result: 11 (soft 21)
```

**Edge Cases Handled:**
- Multiple aces (can reduce multiple times)
- All face cards (all count as 10)
- Bust scenarios (returns > 21)

**Time Complexity**: O(n) where n = cards in hand

#### **6. isBlackjack()**

```typescript
export function isBlackjack(hand: Hand): boolean
```

**Purpose**: Checks if hand is blackjack (21 with exactly 2 cards)

**Blackjack Rules:**
- Must have exactly 2 cards
- Must total exactly 21
- Usually Ace + 10-value card

**Why Check Immediately?** Blackjack pays 3:2, not 2:1

#### **7. dealerPlay()** ⭐ **DEALER AI**

```typescript
export function dealerPlay(shoe: Card[], dealer: Hand): void
```

**Purpose**: Implements dealer's automatic play rules

**Dealer Rules:**
- **Must hit** if value < 17
- **Must stand** if value ≥ 17
- **Soft 17**: In this implementation, dealer hits on soft 17 (value 17 with an ace counted as 11)

**Algorithm:**
```typescript
while (handValue(dealer) < 17) {
  draw(shoe, dealer);
}
```

**Why While Loop?** Dealer continues hitting until ≥ 17

**Time Complexity**: O(n) where n = cards drawn

#### **8. settle()** ⭐ **ROUND RESOLUTION**

```typescript
export function settle(player: Hand, dealer: Hand): Outcome
```

**Purpose**: Determines round outcome after both hands are final

**Decision Tree:**
```
1. Player blackjack? → player_blackjack (if dealer not blackjack)
2. Dealer blackjack? → dealer_blackjack (if player not blackjack)
3. Player bust (>21)? → dealer_win
4. Dealer bust (>21)? → player_win
5. Player > Dealer? → player_win
6. Dealer > Player? → dealer_win
7. Equal? → push (tie)
```

**Why This Order?**
- Blackjack beats regular 21
- Busts checked before comparison
- Comparison handles ties

**Return Type:** Union type ensures only valid outcomes

#### **9. formatCard()**

```typescript
export function formatCard(card: Card): string
```

**Purpose**: Formats card for display (e.g., "A♥")

**Output Format:** `rank + suit` (e.g., "K♠", "10♦")

---

## React Components

### 1. **App Component** (`src/App.tsx`)

#### **Component Type**: Functional Component with Hooks

```typescript
export default function App()
```

**Purpose**: Main application orchestrator

#### **State Variables (9 useState hooks)**

1. **`shoe`**: `Card[]` - Current deck of cards
   - **Initialization**: `useState(() => createShuffledShoe(6))`
   - **Lazy Initialization**: Function only runs once on mount
   - **Why 6 decks?** Realistic casino shoe

2. **`player`**: `Hand` - Player's cards
   - **Initial**: `[]` (empty array)
   - **Updates**: When cards dealt or hit

3. **`dealer`**: `Hand` - Dealer's cards
   - **Initial**: `[]`
   - **Updates**: When dealt or dealer plays

4. **`dealerHoleHidden`**: `boolean` - Controls hole card visibility
   - **True**: Dealer's second card hidden
   - **False**: All cards visible
   - **When Revealed**: On stand, bust, or blackjack

5. **`bet`**: `number` - Current bet amount
   - **Initial**: `0`
   - **Updates**: When chips clicked

6. **`credits`**: `number` - Player's in-game currency
   - **Initial**: `STARTING_CREDITS` (100)
   - **Updates**: On bet, win, loss

7. **`outcome`**: `RoundOutcome` - Current game state
   - **Initial**: `'idle'`
   - **State Machine**: Controls game flow

8. **`dealing`**: `boolean` - Animation flag
   - **Purpose**: Triggers card dealing animation
   - **Duration**: 400ms

9. **`playerName`**: `string` - Player's name
   - **Persisted**: localStorage
   - **Display**: Footer

10. **`autoPlay`**: `boolean` - Autoplay toggle
    - **Default**: `true`
    - **Effect**: Auto-starts next round

#### **Derived State**

```typescript
const canBet = outcome === 'idle' && player.length === 0 && dealer.length === 0;
const canPlay = outcome === 'playing';
```

**Why Derived?** Computed from state, not stored separately (optimization)

#### **Event Handlers**

##### **handleBet(amount: number)**
```typescript
function handleBet(amount: number) {
  if (!canBet) return;  // Guard clause
  if (credits >= amount) {
    setBet((b) => b + amount);      // Functional update
    setCredits((c) => c - amount);  // Functional update
  }
}
```

**Patterns:**
- **Guard Clause**: Early return if conditions not met
- **Functional Updates**: `setBet((b) => b + amount)` ensures latest state
- **Why Functional?** Prevents stale closure issues

##### **onDeal()**
```typescript
function onDeal() {
  if (!canBet || bet <= 0) return;
  setDealing(true);
  const currentShoe = shoe.length < 52 ? createShuffledShoe(6) : [...shoe];
  // ... deal cards
  setTimeout(() => setDealing(false), 400);
}
```

**Key Concepts:**
- **Shuffle Check**: Reshuffles if < 52 cards remain
- **Spread Operator**: `[...shoe]` creates shallow copy
- **Animation Timing**: setTimeout for UI feedback

##### **onHit()**
```typescript
function onHit() {
  const newShoe = [...shoe];
  const newPlayer = [...player];
  draw(newShoe, newPlayer);
  setShoe(newShoe);
  setPlayer(newPlayer);
}
```

**Why Copy Arrays?**
- **Immutability**: React detects state changes
- **Shallow Copy**: `[...array]` creates new reference
- **Mutation**: `draw()` modifies copies, not state directly

##### **onStand()**
```typescript
function onStand() {
  setDealerHoleHidden(false);  // Reveal hole card
  dealerPlay(newShoe, newDealer);  // Dealer AI
  const result = settle(player, newDealer);  // Determine outcome
  // Update credits based on outcome
}
```

**Sequence:**
1. Reveal hole card
2. Dealer plays (automatic)
3. Settle round
4. Update credits

#### **useEffect Hooks**

##### **1. Player Name Persistence**

```typescript
useEffect(() => {
  const saved = localStorage.getItem('playerName');
  if (saved) setPlayerName(saved);
}, []);  // Empty deps = run once on mount
```

**Pattern**: Load on mount

```typescript
useEffect(() => {
  localStorage.setItem('playerName', playerName);
}, [playerName]);  // Run when playerName changes
```

**Pattern**: Save on change

##### **2. Autoplay Effect** ⭐ **COMPLEX**

```typescript
useEffect(() => {
  const terminal = ['player_bust', 'dealer_bust', ...];
  if (!autoPlay) return;
  if (!terminal.includes(outcome)) return;
  
  const id = setTimeout(() => {
    // Reset and deal next round
  }, 1200);
  
  return () => clearTimeout(id);  // Cleanup
}, [outcome]);
```

**Key Concepts:**
- **Dependency Array**: `[outcome]` - runs when outcome changes
- **Guard Clauses**: Early returns for invalid states
- **setTimeout**: Delays autoplay for UX
- **Cleanup Function**: Cancels timeout if component unmounts or deps change

**Why Cleanup?** Prevents memory leaks and race conditions

#### **useMemo Hook**

```typescript
const headline = useMemo(() => {
  switch (outcome) {
    case 'idle': return 'Place your bet';
    // ... more cases
  }
}, [outcome]);
```

**Purpose**: Memoize computed value

**Why useMemo?**
- **Performance**: Only recalculates when `outcome` changes
- **Reference Equality**: Same reference if deps unchanged

**When to use?** Expensive computations or when child components depend on reference equality

---

### 2. **Table Component** (`src/components/Table.tsx`)

#### **Component Type**: Presentational Component

```typescript
export default function Table({ player, dealer, dealerHoleHidden, dealing, betAmount, shoeCount }: Props)
```

**Purpose**: Renders casino table UI

#### **Props Interface**

```typescript
type Props = {
  player: Hand;
  dealer: Hand;
  dealerHoleHidden: boolean;
  dealing: boolean;
  betAmount: number;
  shoeCount: number;
};
```

**Why Props?** Component receives data, doesn't manage state (presentational pattern)

#### **JSX Structure**

1. **Dealer Rail**: Avatar, name, shoe count
2. **Dealer Area**: Hand display, value
3. **Bet Spot**: Visual bet indicator
4. **Player Area**: Hand display, value

#### **Conditional Rendering**

```typescript
{idx === 1 && dealerHoleHidden ? '' : formatCard(c)}
```

**Pattern**: Ternary operator for conditional display

**Why `idx === 1`?** Second card (index 1) is the hole card

#### **Key Prop**

```typescript
key={c.id}
```

**Why Required?** React needs unique keys for list items

**Purpose**: Enables efficient reconciliation (Virtual DOM diffing)

---

### 3. **Controls Component** (`src/components/Controls.tsx`)

#### **Component Type**: Presentational Component with Callbacks

**Purpose**: Renders betting and game action buttons

#### **Props Pattern**

```typescript
type Props = {
  credits: number;
  bet: number;
  canBet: boolean;
  canPlay: boolean;
  onBet: (amount: number) => void;
  onDeal: () => void;
  onHit: () => void;
  onStand: () => void;
  onReset: () => void;
};
```

**Pattern**: **Inverse Data Flow** (Lifting State Up)
- Parent (App) manages state
- Child (Controls) receives callbacks
- Child invokes callbacks to update parent state

#### **Button Disabling**

```typescript
disabled={!canBet || credits < b}
```

**Purpose**: Prevents invalid actions

**UX**: Visual feedback (disabled styling)

---

### 4. **ErrorBoundary Component** (`src/components/ErrorBoundary.tsx`)

#### **Component Type**: Class Component

**Why Class Component?** Error boundaries only work with class components (React limitation)

#### **Lifecycle Methods**

##### **getDerivedStateFromError()**

```typescript
static getDerivedStateFromError(error: unknown): State {
  return { hasError: true, message: error instanceof Error ? error.message : String(error) };
}
```

**Purpose**: Updates state when error occurs

**When Called:** During render phase

**Why Static?** Called by React, not instance method

##### **componentDidCatch()**

```typescript
componentDidCatch(error: unknown, info: unknown) {
  console.error('UI error:', error, info);
}
```

**Purpose**: Logs error for debugging

**When Called:** After render phase

**Use Cases:**
- Logging to error tracking service
- Analytics
- User notifications

#### **Render Logic**

```typescript
if (this.state.hasError) {
  return <div>Error UI</div>;  // Fallback UI
}
return this.props.children;  // Normal render
```

**Pattern**: Conditional rendering based on error state

---

## State Management

### State Flow Architecture

```
App Component (State Owner)
    ↓ (props)
Table, Controls (Presentational)
    ↑ (callbacks)
App Component (State Updater)
```

### State Updates Pattern

```typescript
// ❌ BAD (Direct mutation)
shoe.pop();

// ✅ GOOD (Immutable update)
const newShoe = [...shoe];
newShoe.pop();
setShoe(newShoe);
```

**Why Immutability?**
- React's reconciliation algorithm
- Reference equality checks
- Time-travel debugging
- Predictable state updates

### State Updates with Functions

```typescript
setBet((b) => b + amount);
```

**Why Functional Updates?**
- **Async State**: React may batch updates
- **Stale Closures**: Ensures latest state value
- **Race Conditions**: Prevents concurrent update issues

---

## React Hooks & Patterns

### useState Hook

**Syntax:**
```typescript
const [state, setState] = useState(initialValue);
```

**Return Value:**
- Array with 2 elements: `[currentState, setterFunction]`
- **Array Destructuring**: `const [state, setState]` extracts both

**Lazy Initialization:**
```typescript
const [shoe] = useState(() => createShuffledShoe(6));
```
Function only executes once on mount (optimization)

### useEffect Hook

**Syntax:**
```typescript
useEffect(() => {
  // Side effect
  return () => { /* cleanup */ };
}, [dependencies]);
```

**Dependency Array:**
- `[]`: Run once on mount
- `[dep]`: Run when `dep` changes
- No array: Run on every render (⚠️ usually wrong)

**Cleanup Function:**
- Runs before next effect or unmount
- Prevents memory leaks (timers, subscriptions)

### useMemo Hook

**Syntax:**
```typescript
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
```

**Purpose**: Memoize expensive computations

**When to Use:**
- Expensive calculations
- Reference equality important for child components
- Preventing unnecessary recalculations

### Custom Hooks Pattern

**Not used in this project**, but pattern:

```typescript
function useGameState() {
  const [state, setState] = useState(initial);
  // ... logic
  return [state, setState];
}
```

**Benefits:**
- Reusable logic
- Separation of concerns
- Testability

---

## UI/UX Implementation

### CSS Architecture

**File**: `src/styles.css`

#### **CSS Variables (Custom Properties)**

```css
:root {
  --felt: #0b7f47;
  --felt-dark: #0a6f3f;
  --table-edge: #0f9d58;
  /* ... */
}
```

**Benefits:**
- Centralized theme
- Easy color changes
- Consistent design

#### **CSS Grid Layout**

```css
.app {
  display: grid;
  grid-template-rows: auto 1fr auto;
}
```

**Structure:**
- Header (auto height)
- Main (flexible, takes remaining space)
- Footer (auto height)

#### **Animations**

**Card Dealing:**
```css
.hand.dealing .card {
  transform: translateY(-6px);
  transition: transform 220ms ease;
}
```

**Purpose**: Visual feedback during card dealing

**Hover Effects:**
```css
.card:hover {
  transform: translateY(-4px) rotate(-0.5deg);
}
```

**Purpose**: Interactive feedback

---

## Metrics System

### Architecture

**Language**: Python 3
**Purpose**: Analyze TypeScript/React source code

### File Discovery (`common.py`)

#### **get_js_files()**

```python
def get_js_files(root_dir: str):
    js_files = []
    for root, dirs, files in os.walk(root_dir):
        dirs[:] = [d for d in dirs if d not in ['node_modules', ...]]
        # ... collect files
    return js_files
```

**Algorithm**: Recursive directory traversal

**Exclusions**: `node_modules`, `dist`, `build`, `.next`, `.git`

**File Types**: `.js`, `.jsx`, `.ts`, `.tsx`

#### **extract_tokens()**

```python
def extract_tokens(file_path: str):
    try:
        tokens = esprima.tokenize(code)
        return [{"type": t.type, "value": t.value} for t in tokens]
    except Exception:
        # Regex fallback
```

**Two-Stage Approach:**
1. **Primary**: esprima (accurate tokenization)
2. **Fallback**: Regex (handles complex TypeScript)

**Why Fallback?** TypeScript syntax may not parse with esprima

#### **classify_tokens()**

```python
def classify_tokens(tokens):
    operators, operands = [], []
    for t in tokens:
        if t["type"] in ["Keyword", "Punctuator"]:
            operators.append(t["value"])
        else:
            operands.append(t["value"])
    return operators, operands
```

**Purpose**: Separate tokens for Halstead metrics

---

### Halstead Metrics (`halstead.py`)

#### **Formulas**

```python
n1 = len(set(operators))      # Unique operators
n2 = len(set(operands))       # Unique operands
N1 = len(operators)           # Total operators
N2 = len(operands)            # Total operands
n = n1 + n2                   # Vocabulary
N = N1 + N2                    # Program Length
volume = N * log2(n)          # Volume
difficulty = (n1 / 2) * (N2 / n2)  # Difficulty
effort = difficulty * volume   # Effort
```

**Halstead Theory:**
- **Operators**: Keywords, punctuation (+, -, =, etc.)
- **Operands**: Variables, constants, literals
- **Volume**: Program size measure
- **Difficulty**: Estimated complexity
- **Effort**: Development effort estimate

---

### Information Flow (`information_flow.py`)

#### **Fan-In/Fan-Out Calculation**

```python
def compute_fan_in_out(code: str):
    functions = re.findall(r'function\s+([A-Za-z_][A-Za-z0-9_]*)', code)
    calls = re.findall(r'([A-Za-z_][A-Za-z0-9_]*)\s*\(', code)
    
    for func in functions:
        fan_in = call_counts.get(func, 0)   # Calls received
        fan_out = sum(1 for c in calls if c != func)  # Calls made
        info_flow[func] = (fan_in * fan_out) ** 2
```

**Metrics:**
- **Fan-In**: Number of calls received by function
- **Fan-Out**: Number of calls made by function
- **Information Flow**: `(Fan-In × Fan-Out)²`

**Purpose**: Measure function coupling

---

### Live Variables (`live_variables.py`)

```python
def compute_live_vars(code: str):
    vars_declared = re.findall(r'\b(?:let|const|var)\s+([A-Za-z_][A-Za-z0-9_]*)', code)
    vars_used = re.findall(r'\b([A-Za-z_][A-Za-z0-9_]*)\b', code)
    
    unique_vars = set(vars_declared)
    live_vars = len(unique_vars)
    avg_live = len(vars_used) / max(1, len(unique_vars))
    
    return live_vars, avg_live
```

**Metrics:**
- **TotalLiveVariables**: Unique variables declared
- **AvgLiveVariablesPerFile**: Average usage per variable

**Purpose**: Measure variable complexity

---

## SQA Activities

See [SQA_ACTIVITIES.md](./SQA_ACTIVITIES.md) for complete table.

---

## Common Professor Questions & Answers

### Q1: "Explain the card shuffling algorithm"

**Answer**: We use the Fisher–Yates shuffle, an O(n) algorithm that ensures uniform random distribution. It iterates backwards through the array, swapping each element with a random element from the unshuffled portion.

### Q2: "How does React state management work in this project?"

**Answer**: We use React's `useState` hook for local component state. The App component is the state owner, managing all game state (shoe, hands, bets, credits). Child components receive state via props and update state via callback functions (inverse data flow pattern).

### Q3: "What is the difference between operators and operands in Halstead metrics?"

**Answer**: Operators are keywords and punctuation (if, for, +, -, =). Operands are variables, constants, and literals. Halstead metrics use these to calculate program complexity through formulas like Volume = N × log₂(n) where N is total tokens and n is unique tokens.

### Q4: "Explain the handValue() function logic"

**Answer**: The function first counts all cards, treating aces as 11. Then, if the total exceeds 21 and aces exist, it reduces the total by 10 for each ace (converting 11 to 1). This handles soft hands (aces counted as 11) and hard hands (aces counted as 1).

### Q5: "Why use TypeScript union types?"

**Answer**: Union types restrict values to a specific set (e.g., `'♠' | '♥' | '♦' | '♣'`). This prevents invalid values at compile-time, provides IntelliSense autocomplete, and makes the code self-documenting.

### Q6: "What is the purpose of useEffect cleanup functions?"

**Answer**: Cleanup functions prevent memory leaks by canceling timers, unsubscribing from events, or clearing resources when components unmount or dependencies change. In our autoplay effect, we clear the setTimeout to prevent race conditions.

### Q7: "Explain the dealer AI algorithm"

**Answer**: The `dealerPlay()` function uses a simple while loop that continues drawing cards while the hand value is less than 17. This implements the standard casino rule: dealer must hit on soft 17 and below, stand on 17 or higher.

### Q8: "How does the autoplay feature work?"

**Answer**: A `useEffect` hook watches the `outcome` state. When a terminal outcome occurs (win, loss, push), it sets a timeout to automatically reset the round state and deal again after 1.2 seconds. The cleanup function cancels the timeout if the component unmounts or dependencies change.

### Q9: "What is the difference between functional and class components?"

**Answer**: Functional components are simpler, use hooks for state/effects, and are the recommended approach. Class components are needed for error boundaries (React limitation). Our project uses functional components except for ErrorBoundary.

### Q10: "Explain the round settlement logic"

**Answer**: The `settle()` function implements a decision tree: first checks for blackjacks (special case), then checks for busts, then compares hand values. Blackjack beats regular 21, busts lose automatically, and equal values result in a push (tie).

---

## Key Takeaways for Exam/Viva

1. **State Management**: App component owns state, children receive via props
2. **Pure Functions**: Game logic in `blackjack.ts` has no side effects
3. **TypeScript**: Union types ensure type safety
4. **React Hooks**: useState for state, useEffect for side effects, useMemo for optimization
5. **Immutable Updates**: Always create new arrays/objects, don't mutate state
6. **Error Boundaries**: Class components required for error handling
7. **Metrics**: Halstead (complexity), Information Flow (coupling), Live Variables (usage)
8. **Algorithms**: Fisher–Yates shuffle, hand value calculation with ace handling

---

**End of Technical Documentation**

