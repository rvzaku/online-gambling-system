import React from 'react';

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

const BETS = [5, 10, 20, 50];

export default function Controls({ credits, bet, canBet, canPlay, onBet, onDeal, onHit, onStand, onReset }: Props) {
  return (
    <div className="controls">
      <div className="row">
        <div className="credits">Credits: ${credits}</div>
        <div className="bet">Bet: ${bet}</div>
      </div>
      <div className="row">
        <div className="chips">
          {BETS.map((b) => (
            <button
              key={b}
              className="chip"
              disabled={!canBet || credits < b}
              onClick={() => onBet(b)}
              aria-label={`Bet ${b}`}
            >
              ${b}
            </button>
          ))}
        </div>
      </div>
      <div className="row actions">
        <button className="primary" disabled={!canBet || bet === 0} onClick={onDeal}>Deal</button>
        <button disabled={!canPlay} onClick={onHit}>Hit</button>
        <button disabled={!canPlay} onClick={onStand}>Stand</button>
        <button onClick={onReset}>Reset</button>
      </div>
    </div>
  );
}



