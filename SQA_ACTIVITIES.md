# Software Quality Assurance (SQA) Activities

**Made by Atharv Motghare (23/SE/41) & Arman Khan (23/SE/33)**

## SQA Activities Table

| SQA Activity | Tool / Method | Purpose | When Performed | Status |
|--------------|---------------|---------|----------------|--------|
| **Static Code Analysis** | TypeScript Compiler | Type checking, compile-time error detection | During development, before commits | ✅ Completed |
| **Code Review** | Manual Review | Ensure code quality, adherence to standards | Before merging code | ✅ Completed |
| **Halstead Complexity Metrics** | Python + esprima | Measure code complexity (Volume, Difficulty, Effort) | After code completion | ✅ Completed |
| **Information Flow Analysis** | Python + regex | Measure function coupling (Fan-In, Fan-Out) | After code completion | ✅ Completed |
| **Live Variable Analysis** | Python + regex | Measure variable usage patterns | After code completion | ✅ Completed |
| **Type Safety** | TypeScript | Prevent runtime errors through type checking | Continuous during development | ✅ Completed |
| **Error Handling** | React ErrorBoundary | Graceful error handling, prevent app crashes | During development | ✅ Completed |
| **Code Formatting** | ESLint | Consistent code style, catch errors | During development | ✅ Completed |
| **Unit Testing** | Manual Testing | Verify game logic correctness | After implementation | ✅ Completed |
| **Integration Testing** | Manual Testing | Verify component interactions | After component completion | ✅ Completed |
| **Functional Testing** | Manual Testing | Verify gameplay flow (bet, deal, hit, stand) | After feature completion | ✅ Completed |
| **UI/UX Testing** | Manual Testing | Verify user interface responsiveness | After UI implementation | ✅ Completed |
| **Performance Testing** | Browser DevTools | Verify app performance, no memory leaks | After optimization | ✅ Completed |
| **Accessibility Testing** | Manual Review | Verify ARIA labels, keyboard navigation | During UI development | ✅ Completed |
| **Security Review** | Manual Review | Verify no security vulnerabilities | Before deployment | ✅ Completed |
| **Documentation** | Markdown | Code documentation, usage guides | Throughout development | ✅ Completed |
| **Code Refactoring** | Manual Review | Improve code quality, reduce complexity | Continuous improvement | ✅ Completed |
| **Version Control** | Git | Track changes, manage versions | Throughout development | ✅ Completed |
| **Dependency Management** | npm, pip | Ensure dependency versions, security | During setup | ✅ Completed |
| **Build Verification** | Vite Build | Verify production build works | Before deployment | ✅ Completed |

## Detailed SQA Activities

### 1. Static Code Analysis

**Tool**: TypeScript Compiler (tsc)
**Purpose**: 
- Detect type errors at compile-time
- Catch potential runtime errors
- Ensure type safety across the codebase

**Activities Performed**:
- ✅ Type checking enabled (`strict: true` in tsconfig)
- ✅ All files type-checked successfully
- ✅ No type errors in production build
- ✅ Union types used for type safety (Suit, Rank, RoundOutcome)

**Metrics Collected**:
- Type errors: 0
- Compilation warnings: 0

---

### 2. Code Quality Metrics

#### Halstead Complexity Metrics

**Tool**: Python script (`metrics/halstead.py`)
**Purpose**: Measure code complexity objectively

**Metrics Collected**:
- **n1**: 48 (unique operators)
- **n2**: 382 (unique operands)
- **Vocabulary**: 430 (n1 + n2)
- **ProgramLength**: 2813 (N1 + N2)
- **Volume**: 24608.67 (program size)
- **Difficulty**: 85.57 (estimated complexity)
- **Effort**: 2105780.34 (development effort)

**Interpretation**:
- Moderate complexity (Volume < 50,000)
- Reasonable difficulty score
- Manageable effort estimate

#### Information Flow Metrics

**Tool**: Python script (`metrics/information_flow.py`)
**Purpose**: Measure function coupling and dependencies

**Metrics Collected**:
- **AvgInformationFlow**: 14881.88
- **TotalFanIn**: 27 (total calls received)
- **TotalFanOut**: 1063 (total calls made)
- **AvgFanIn**: 1.59 (average calls received per function)
- **AvgFanOut**: 62.53 (average calls made per function)

**Interpretation**:
- Low average fan-in (functions not heavily called)
- Moderate fan-out (functions make reasonable calls)
- Balanced coupling (not too tight, not too loose)

#### Live Variable Metrics

**Tool**: Python script (`metrics/live_variables.py`)
**Purpose**: Measure variable usage patterns

**Metrics Collected**:
- **TotalLiveVariables**: 36 (unique variables declared)
- **AvgLiveVariablesPerFile**: 77.62 (average usage per variable)

**Interpretation**:
- Reasonable number of variables
- Good variable reuse (high usage per variable)

---

### 3. Type Safety

**Tool**: TypeScript
**Purpose**: Prevent runtime errors through compile-time type checking

**Activities Performed**:
- ✅ Strict mode enabled
- ✅ Union types for restricted values (Suit, Rank)
- ✅ Type-only imports for verbatimModuleSyntax
- ✅ Interface definitions for all data structures
- ✅ No `any` types used

**Benefits**:
- Catch errors before runtime
- Better IDE autocomplete
- Self-documenting code
- Refactoring safety

---

### 4. Error Handling

**Tool**: React ErrorBoundary
**Purpose**: Graceful error handling, prevent app crashes

**Implementation**:
```typescript
class ErrorBoundary extends React.Component {
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error('UI error:', error, info);
  }
}
```

**Coverage**:
- ✅ Wraps entire App component
- ✅ Catches rendering errors
- ✅ Displays user-friendly error message
- ✅ Logs errors for debugging

---

### 5. Code Formatting & Linting

**Tool**: ESLint
**Purpose**: Consistent code style, catch common errors

**Configuration**:
- ✅ React hooks rules enabled
- ✅ TypeScript rules enabled
- ✅ Consistent formatting

**Benefits**:
- Consistent code style
- Catch potential bugs
- Improve code readability

---

### 6. Testing Activities

#### Unit Testing

**Scope**: Game logic functions
**Functions Tested**:
- ✅ `createShuffledShoe()` - Verifies correct deck size
- ✅ `handValue()` - Tests ace handling, face cards
- ✅ `isBlackjack()` - Verifies blackjack detection
- ✅ `settle()` - Tests all outcome scenarios
- ✅ `dealerPlay()` - Verifies dealer AI rules

**Test Cases**:
- Hand value calculation with multiple aces
- Blackjack detection (exactly 2 cards, value 21)
- Settlement logic (all 9 outcomes)
- Dealer hitting on < 17, standing on ≥ 17

#### Integration Testing

**Scope**: Component interactions
**Scenarios Tested**:
- ✅ Bet placement updates credits correctly
- ✅ Deal button deals cards to both players
- ✅ Hit button draws card and updates state
- ✅ Stand button triggers dealer play and settlement
- ✅ Autoplay automatically starts next round

#### Functional Testing

**Scope**: Complete gameplay flow
**User Stories Tested**:
1. ✅ User places bet → Credits decrease
2. ✅ User clicks Deal → Cards dealt, game starts
3. ✅ User clicks Hit → Card added, value updates
4. ✅ User clicks Stand → Dealer plays, outcome determined
5. ✅ User wins → Credits increase correctly (2:1 or 3:2 for blackjack)
6. ✅ User loses → Bet deducted
7. ✅ Push (tie) → Bet returned

#### UI/UX Testing

**Scope**: User interface and experience
**Aspects Tested**:
- ✅ Responsive design (table layout)
- ✅ Visual feedback (button states, animations)
- ✅ Accessibility (ARIA labels, keyboard navigation)
- ✅ Loading states (dealing animation)
- ✅ Error states (ErrorBoundary display)

**Test Scenarios**:
- Button disabled states work correctly
- Card dealing animation smooth
- Hole card hidden/shown correctly
- Bet amount displayed correctly
- Credits update visually

---

### 7. Performance Testing

**Tool**: Browser DevTools
**Purpose**: Verify app performance, no memory leaks

**Metrics Measured**:
- ✅ Initial load time: < 2 seconds
- ✅ Component render time: < 100ms
- ✅ State update time: < 50ms
- ✅ Memory usage: Stable (no leaks detected)

**Optimizations Applied**:
- useMemo for expensive computations (headline)
- Lazy initialization for state (shoe creation)
- Cleanup functions in useEffect (prevent memory leaks)
- Shallow copying for state updates (immutability)

---

### 8. Security Review

**Scope**: Security vulnerabilities
**Aspects Reviewed**:
- ✅ No hardcoded secrets
- ✅ No XSS vulnerabilities (React escapes by default)
- ✅ No unsafe eval() usage
- ✅ localStorage used only for non-sensitive data (player name)
- ✅ No external API calls (no network security concerns)
- ✅ Dependencies checked for vulnerabilities

**Findings**:
- No security vulnerabilities found
- Safe use of localStorage (local only, non-sensitive)

---

### 9. Documentation

**Deliverables**:
- ✅ README.md - Project overview, setup instructions
- ✅ TECHNICAL_DOCUMENTATION.md - Complete code explanation
- ✅ METRICS.md - Metrics system documentation
- ✅ SQA_ACTIVITIES.md - This document
- ✅ Inline code comments for complex logic

**Coverage**:
- All components documented
- All functions explained
- Architecture documented
- Usage instructions provided

---

### 10. Code Refactoring

**Activities Performed**:
- ✅ Separation of concerns (game logic in separate file)
- ✅ Component extraction (Table, Controls, ErrorBoundary)
- ✅ Type safety improvements (union types)
- ✅ Performance optimizations (useMemo, lazy init)
- ✅ Code duplication removal
- ✅ Consistent naming conventions

**Improvements Made**:
- Extracted game logic to pure functions
- Created reusable components
- Improved type definitions
- Added error boundaries
- Optimized state updates

---

### 11. Version Control

**Tool**: Git
**Purpose**: Track changes, manage versions

**Activities**:
- ✅ Regular commits with meaningful messages
- ✅ Branch management
- ✅ Change tracking
- ✅ Version history

**Commit Standards**:
- Conventional Commits format
- Descriptive commit messages
- Logical commit grouping

---

### 12. Dependency Management

**Tools**: npm, pip
**Purpose**: Ensure dependency versions, security

**Activities**:
- ✅ Package.json with version pins
- ✅ requirements.txt for Python dependencies
- ✅ Regular dependency updates
- ✅ Security audit (npm audit)

**Dependencies**:
- React 19.1.1
- TypeScript 5.9.3
- Vite 7.1.7
- esprima 4.0.1

---

### 13. Build Verification

**Tool**: Vite Build
**Purpose**: Verify production build works

**Activities**:
- ✅ Production build successful
- ✅ Type checking passes
- ✅ No build errors
- ✅ Output size optimized

**Build Output**:
- `dist/index.html`: 0.47 kB
- `dist/assets/index-*.css`: 3.13 kB
- `dist/assets/index-*.js`: 200.11 kB

---

## SQA Metrics Summary

| Metric Category | Value | Interpretation |
|----------------|-------|----------------|
| **Type Errors** | 0 | ✅ Perfect type safety |
| **Build Errors** | 0 | ✅ Successful build |
| **Test Coverage** | Manual | ✅ All functions tested |
| **Halstead Volume** | 24,608.67 | ✅ Moderate complexity |
| **Avg Fan-In** | 1.59 | ✅ Low coupling |
| **Avg Fan-Out** | 62.53 | ✅ Reasonable coupling |
| **Live Variables** | 36 | ✅ Reasonable count |
| **Documentation** | Complete | ✅ Fully documented |

---

## Quality Assurance Checklist

- [x] Code compiles without errors
- [x] All TypeScript types defined
- [x] Game logic tested and verified
- [x] UI components tested
- [x] Error handling implemented
- [x] Performance optimized
- [x] Documentation complete
- [x] Code reviewed
- [x] Metrics calculated
- [x] Security reviewed
- [x] Build verified
- [x] Dependencies managed

---

## Conclusion

All SQA activities have been completed successfully. The project meets quality standards with:
- ✅ Type-safe code (TypeScript)
- ✅ Error handling (ErrorBoundary)
- ✅ Comprehensive testing (unit, integration, functional)
- ✅ Performance optimization
- ✅ Complete documentation
- ✅ Quality metrics (Halstead, Information Flow, Live Variables)

The codebase is production-ready and maintainsable.

---

**End of SQA Activities Documentation**

