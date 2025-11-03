import React from 'react';
import type { Card, Hand } from '../types';
import { formatCard, handValue } from '../game/blackjack';

type Props = {
  player: Hand;
  dealer: Hand;
  dealerHoleHidden: boolean;
  dealing: boolean;
  betAmount: number;
  shoeCount: number;
};

export default function Table({ player, dealer, dealerHoleHidden, dealing, betAmount, shoeCount }: Props) {
  return (
    <div className="table">
      <div className="felt" />
      <div className="dealer-rail">
        <div className="dealer-id">
          <img src="/dealer.svg" alt="Dealer" className="dealer-avatar" />
          <div className="dealer-name">Dealer</div>
        </div>
        <div className="shoe-info">
          <span className="pill">Shoe: {shoeCount}</span>
        </div>
      </div>
      <div className="dealer-area">
        <div className="label">Dealer</div>
        <div className={`hand ${dealing ? 'dealing' : ''}`}>
          {dealer.map((c: Card, idx: number) => (
            <div className={`card ${idx === 1 && dealerHoleHidden ? 'hole' : ''}`} key={c.id}>
              <span>{idx === 1 && dealerHoleHidden ? '' : formatCard(c)}</span>
            </div>
          ))}
        </div>
        <div className="value">{dealerHoleHidden ? '??' : handValue(dealer)}</div>
      </div>

      <div className="bet-spot">
        <div className="bet-ring">
          <div className="bet-amount">${betAmount}</div>
          {betAmount > 0 && (
            <div className="chip-stack">
              <div className="chip token" />
              <div className="chip token" />
              <div className="chip token" />
            </div>
          )}
        </div>
      </div>

      <div className="player-area">
        <div className="label">You</div>
        <div className={`hand ${dealing ? 'dealing' : ''}`}>
          {player.map((c: Card) => (
            <div className="card" key={c.id}>
              <span>{formatCard(c)}</span>
            </div>
          ))}
        </div>
        <div className="value">{handValue(player)}</div>
      </div>
    </div>
  );
}

