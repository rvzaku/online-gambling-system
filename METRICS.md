# Software Quality Metrics Documentation

This document explains how to run and interpret the software quality metrics for the Blackjack Casino project.

## Running Metrics

### Quick Start

From the `frontend` directory:

```bash
npm run metrics
```

### Manual Execution

```bash
cd metrics
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
python3 main.py
```

## Metrics Categories

The metrics system analyzes the TypeScript/React source code in `frontend/src` and produces three categories of metrics:

### 1. Halstead Complexity Metrics

These measure code complexity based on operators and operands:

- **n1**: Number of unique operators
- **n2**: Number of unique operands
- **N1**: Total number of operators
- **N2**: Total number of operands
- **Vocabulary**: n1 + n2 (total unique tokens)
- **ProgramLength**: N1 + N2 (total tokens)
- **Volume**: N * log2(n) - measures program size
- **Difficulty**: (n1/2) * (N2/n2) - estimated difficulty
- **Effort**: Difficulty * Volume - development effort estimate
- **BasicInformation**: Same as Volume (Halstead volume)

### 2. Information Flow Metrics

These measure function coupling and information flow:

- **AvgInformationFlow**: Average information flow per function (IF = [FAN_IN × FAN_OUT]²)
- **TotalFanIn**: Total number of calls received by all functions
- **TotalFanOut**: Total number of calls made by all functions
- **AvgFanIn**: Average fan-in per function (calls received)
- **AvgFanOut**: Average fan-out per function (calls made)

### 3. Live Variable Metrics

These measure variable usage patterns:

- **TotalLiveVariables**: Total unique variables declared across all files
- **AvgLiveVariablesPerFile**: Average number of live variables per source file

## Understanding the Results

### Example Output

```
📊 Software Quality Metrics

1. Halstead Complexity Metrics:
   n1                       : 48
   n2                       : 382
   N1                       : 1451
   N2                       : 1362
   Vocabulary               : 430
   ProgramLength            : 2813
   Volume                   : 24608.67
   Difficulty               : 85.57
   Effort                   : 2105780.34
   BasicInformation         : 24608.67

2. Information Flow Metrics:
   AvgInformationFlow       : 14881.88
   TotalFanIn               : 27
   TotalFanOut              : 1063
   AvgFanIn                 : 1.59
   AvgFanOut                : 62.53

3. Live Variable Metrics:
   TotalLiveVariables       : 36
   AvgLiveVariablesPerFile  : 77.62
```

### What Good Metrics Look Like

- **Lower Volume/Effort**: Indicates simpler, more maintainable code
- **Balanced Fan-In/Fan-Out**: Functions should neither be too coupled (high fan-out) nor too isolated (high fan-in)
- **Reasonable Live Variables**: Too many variables per file can indicate complexity

## Technical Details

### Function Detection

The metrics system detects:
- Traditional function declarations: `function name() {}`
- Arrow functions: `const name = () => {}`
- React components: `export default function Component() {}`
- Exported arrow components: `export const Component = () => {}`

### File Analysis

The system analyzes all `.js`, `.jsx`, `.ts`, and `.tsx` files in `frontend/src`, excluding:
- `node_modules`
- `dist`
- `build`
- `.next`
- `.git`

### Tokenization

Uses `esprima` for JavaScript/TypeScript tokenization with a regex fallback for complex TypeScript syntax.

## Troubleshooting

### No metrics calculated

- Ensure `frontend/src` directory exists
- Check that source files are present
- Verify Python dependencies are installed: `pip install -r requirements.txt`

### Missing metrics

- Check that functions are properly detected (may need regex pattern updates for new syntax)
- Verify file encoding is UTF-8

### Incorrect values

- Metrics are estimates based on regex patterns
- Complex TypeScript syntax may require manual adjustment
- For production use, consider more sophisticated AST-based analysis


