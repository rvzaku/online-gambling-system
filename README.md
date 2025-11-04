# Blackjack Casino (In-Game Credits)

A polished, reactive Blackjack table with green felt, dealer animations, and in-game credits. Includes Python software quality metrics (Halstead, Information Flow, Live Variables) for the frontend codebase.

**Made by Atharv Motghare (23/SE/41) & Arman Khan (23/SE/33)**

## Tools and Technologies Used

| Purpose | Tool / Library | Usage |
|---------|---------------|-------|
| **Frontend Framework** | React 19.1.1 | Component-based UI architecture |
| **Language** | TypeScript 5.9.3 | Type-safe development |
| **Build Tool** | Vite 7.1.7 | Fast development server and production builds |
| **Styling** | CSS3 | Custom green casino table design with animations |
| **State Management** | React Hooks (useState, useEffect) | Game state and autoplay logic |
| **Code Analysis** | esprima 4.0.1 | JavaScript/TypeScript tokenization |
| **Static Analysis** | Python 3 | Halstead, Information Flow, and Live Variable metrics |
| **Version Control** | Git & GitHub | Code reviews and issue tracking |
| **Testing** | Manual testing | Gameplay flow and UI/UX validation |
| **Documentation** | Markdown + README.md | Project documentation |

## Quickstart

### 1. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 3. Run Software Quality Metrics

```bash
# From frontend directory (recommended)
npm run metrics

# Or directly from metrics directory
cd ../metrics
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python3 main.py
```

## Features

- **Realistic Casino Table**: Green felt table with dealer rail, bet spot, and chip visualization
- **In-Game Credits**: Start with $100, bet $5/$10/$20/$50, credits update automatically
- **Autoplay Mode**: Automatically starts next round after outcome (toggleable)
- **Player Name**: Save and display your name in the footer
- **Dealer Presence**: Visual dealer avatar and shoe count indicator
- **Smooth Animations**: Card dealing animations and interactive UI elements
- **Complete Blackjack Rules**: Hit, Stand, Blackjack detection, dealer AI (hits on soft 17)

## Gameplay

- Start with **$100 credits**
- Available bets: **$5 / $10 / $20 / $50** (click chips to add to bet)
- Press **Deal** to start, then **Hit** or **Stand**
- **Blackjack pays 3:2**; regular wins pay 2:1; push returns bet
- Enable **Autoplay** in header to auto-continue rounds

## Software Quality Metrics

The project includes comprehensive software quality analysis:

### Metrics Calculated

1. **Halstead Complexity Metrics**
   - `n1`: Unique operators
   - `n2`: Unique operands
   - `N1`: Total operators
   - `N2`: Total operands
   - `Vocabulary`: n1 + n2
   - `ProgramLength`: N1 + N2
   - `Volume`: Program complexity measure
   - `Difficulty`: Estimated difficulty
   - `Effort`: Development effort estimate
   - `BasicInformation`: Halstead volume

2. **Information Flow Metrics**
   - `AvgInformationFlow`: Average information flow per function
   - `TotalFanIn`: Total calls received by functions
   - `TotalFanOut`: Total calls made by functions
   - `AvgFanIn`: Average fan-in per function
   - `AvgFanOut`: Average fan-out per function

3. **Live Variable Metrics**
   - `TotalLiveVariables`: Total unique variables declared
   - `AvgLiveVariablesPerFile`: Average live variables per source file

### Example Output

```
📊 Software Quality Metrics

1. Halstead Complexity Metrics:
   n1                       : 44.00
   n2                       : 254.00
   N1                       : 1118.00
   N2                       : 1010.00
   Vocabulary               : 298.00
   ProgramLength            : 2128.00
   Volume                   : 17490.39
   Difficulty               : 87.48
   Effort                   : 1530064.88
   BasicInformation         : 17490.39

2. Information Flow Metrics:
   AvgInformationFlow       : 8183.88
   TotalFanIn               : 38.00
   TotalFanOut               : 645.00
   AvgFanIn                 : 0.37
   AvgFanOut                : 6.20

3. Live Variable Metrics:
   TotalLiveVariables       : 32.00
   AvgLiveVariablesPerFile : 59.34
```

## Project Structure

```
onlineGamblingSystem/
├── frontend/
│   ├── src/
│   │   ├── components/      # React components (Table, Controls, ErrorBoundary)
│   │   ├── game/            # Blackjack game logic
│   │   ├── types.ts         # TypeScript type definitions
│   │   ├── App.tsx          # Main application component
│   │   └── main.tsx         # React entry point
│   ├── public/              # Static assets (dealer.svg, favicon)
│   └── package.json         # Frontend dependencies and scripts
├── metrics/
│   ├── common.py           # File discovery and tokenization
│   ├── halstead.py         # Halstead metrics calculation
│   ├── information_flow.py # Fan-in/out and information flow
│   ├── live_variables.py   # Live variable analysis
│   ├── main.py             # Main metrics runner
│   └── requirements.txt    # Python dependencies
└── README.md               # This file
```

## Documentation

- **[TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)**: Complete code explanation for professors/exams
  - Architecture overview
  - Component-by-component breakdown
  - State management patterns
  - React hooks & patterns
  - Game logic algorithms
  - Common professor questions & answers

- **[METRICS.md](./METRICS.md)**: Software quality metrics documentation
  - How to run metrics
  - Metrics explanation
  - Understanding results

- **[SQA_ACTIVITIES.md](./SQA_ACTIVITIES.md)**: Software Quality Assurance activities
  - SQA activities table
  - Testing activities
  - Quality metrics
  - Quality assurance checklist

## Notes

- Purely for entertainment; no real money involved
- Metrics analyze TypeScript/React source code in `frontend/src`
- All metrics are calculated locally; no external services required

## License

Educational project for software engineering course.


