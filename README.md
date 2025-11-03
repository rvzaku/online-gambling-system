# Blackjack Casino (In-Game Credits)

A polished, reactive Blackjack table with green felt, dealer animations, and in-game credits. Includes Python software quality metrics (Halstead, Information Flow, Live Variables) for the frontend codebase.

## Quickstart

1) Install frontend deps

```bash
cd frontend
npm install
```

2) Run the app

```bash
npm run dev
```

3) Run software metrics (requires Python 3)

```bash
# (Optional) create a venv and install requirements
python3 -m venv .venv && source .venv/bin/activate
pip install -r ../metrics/requirements.txt

# Run metrics against frontend/src
npm run metrics
```

## Gameplay
- Start with $100 credits.
- Available bets: $5, $10, $20, $50 (click chips to add to Bet).
- Press Deal, then Hit or Stand.
- Blackjack pays 3:2; push returns bet.

## Tech
- React + TypeScript + Vite
- Clean stateful logic in `src/game/blackjack.ts`
- Metrics under `metrics/` analyze `frontend/src`

## Notes
- Purely for entertainment; no real money.

