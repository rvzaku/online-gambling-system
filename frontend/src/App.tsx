import React, { useEffect, useMemo, useState } from 'react';
import Table from './components/Table';
import Controls from './components/Controls';
import type { Card, Hand, RoundOutcome } from './types';
import { createShuffledShoe, dealInitialHands, dealerPlay, draw, handValue, isBlackjack, settle } from './game/blackjack';

const STARTING_CREDITS = 100;

export default function App() {
  const [shoe, setShoe] = useState<Card[]>(() => createShuffledShoe(6));
  const [player, setPlayer] = useState<Hand>([]);
  const [dealer, setDealer] = useState<Hand>([]);
  const [dealerHoleHidden, setDealerHoleHidden] = useState<boolean>(true);
  const [bet, setBet] = useState<number>(0);
  const [credits, setCredits] = useState<number>(STARTING_CREDITS);
  const [outcome, setOutcome] = useState<RoundOutcome>('idle');
  const [dealing, setDealing] = useState<boolean>(false);
  const [playerName, setPlayerName] = useState<string>('');
  const [autoPlay, setAutoPlay] = useState<boolean>(true);

  const canBet = outcome === 'idle' && player.length === 0 && dealer.length === 0;
  const canPlay = outcome === 'playing';

  function handleBet(amount: number) {
    if (!canBet) return;
    if (credits >= amount) {
      setBet((b) => b + amount);
      setCredits((c) => c - amount);
    }
  }

  function resetRoundState() {
    setPlayer([]);
    setDealer([]);
    setDealerHoleHidden(true);
    setOutcome('idle');
  }

  function onDeal() {
    if (!canBet || bet <= 0) return;
    setDealing(true);
    const currentShoe = shoe.length < 52 ? createShuffledShoe(6) : [...shoe];
    const { shoe: newShoe, player: p, dealer: d } = dealInitialHands(currentShoe);
    setShoe(newShoe);
    setPlayer(p);
    setDealer(d);
    setOutcome('playing');
    setTimeout(() => setDealing(false), 400);

    // Immediate blackjack checks
    const pBJ = isBlackjack(p);
    const dBJ = isBlackjack(d);
    if (pBJ || dBJ) {
      setDealerHoleHidden(false);
      if (pBJ && !dBJ) {
        setOutcome('player_blackjack');
        setCredits((c) => c + Math.floor(bet + bet * 1.5));
      } else if (dBJ && !pBJ) {
        setOutcome('dealer_blackjack');
        // Bet already subtracted
      } else {
        setOutcome('push');
        setCredits((c) => c + bet);
      }
    }
  }

  function onHit() {
    if (!canPlay) return;
    const newShoe = [...shoe];
    const newPlayer = [...player];
    draw(newShoe, newPlayer);
    setShoe(newShoe);
    setPlayer(newPlayer);
    if (handValue(newPlayer) > 21) {
      setDealerHoleHidden(false);
      setOutcome('player_bust');
    }
  }

  function onStand() {
    if (!canPlay) return;
    const newShoe = [...shoe];
    const newDealer = [...dealer];
    setDealerHoleHidden(false);
    dealerPlay(newShoe, newDealer);
    setShoe(newShoe);
    setDealer(newDealer);
    const dv = handValue(newDealer);
    if (dv > 21) {
      setOutcome('dealer_bust');
      setCredits((c) => c + bet * 2);
      return;
    }
    const result = settle(player, newDealer);
    if (result === 'player_win') setCredits((c) => c + bet * 2);
    if (result === 'player_blackjack') setCredits((c) => c + Math.floor(bet + bet * 1.5));
    if (result === 'push') setCredits((c) => c + bet);
    setOutcome(result as RoundOutcome);
  }

  function onResetAll() {
    setShoe(createShuffledShoe(6));
    setCredits(STARTING_CREDITS);
    resetRoundState();
  }

  // Load/save player name
  useEffect(() => {
    const saved = localStorage.getItem('playerName');
    if (saved) setPlayerName(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem('playerName', playerName);
  }, [playerName]);

  // Autoplay next round after an outcome
  useEffect(() => {
    const terminal = ['player_bust', 'dealer_bust', 'player_blackjack', 'dealer_blackjack', 'player_win', 'dealer_win', 'push'];
    if (!autoPlay) return;
    if (!terminal.includes(outcome)) return;
    // Small delay for UX, then re-deal using the same bet if possible
    const id = setTimeout(() => {
      // If bet is zero or credits insufficient, try to set bet to minimum available chip
      const MIN_CHIP = 5;
      if (bet <= 0) {
        if (credits >= MIN_CHIP) {
          setBet(MIN_CHIP);
          setCredits((c) => c - MIN_CHIP);
        } else {
          return; // not enough credits to auto-continue
        }
      }
      if (credits < 0) return;
      // Prepare next round quickly
      resetRoundState();
      // Wait a tick so UI clears, then deal
      setTimeout(() => {
        const canAuto = bet > 0 && (credits >= 0);
        if (canAuto) {
          onDeal();
        }
      }, 200);
    }, 1200);
    return () => clearTimeout(id);
  }, [outcome]);

  const headline = useMemo(() => {
    switch (outcome) {
      case 'idle': return 'Place your bet';
      case 'playing': return 'Your turn';
      case 'player_bust': return 'Bust! Dealer wins';
      case 'dealer_bust': return 'Dealer busts! You win';
      case 'player_blackjack': return 'Blackjack! Payout 3:2';
      case 'dealer_blackjack': return 'Dealer blackjack';
      case 'player_win': return 'You win!';
      case 'dealer_win': return 'Dealer wins';
      case 'push': return 'Push';
      default: return '';
    }
  }, [outcome]);

  return (
    <div className="app">
      <header>
        <h1>Blackjack Casino</h1>
        <div className="subtitle">Classic 21 • Smooth & reactive gameplay</div>
        <div className="toolbar">
          <label className="name">
            <span>Player name</span>
            <input
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Enter your name"
            />
          </label>
          <label className="autoplay">
            <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} />
            <span>Autoplay next round</span>
          </label>
        </div>
      </header>

      <main>
        <div className="headline">{headline}</div>
        <Table
          player={player}
          dealer={dealer}
          dealerHoleHidden={dealerHoleHidden}
          dealing={dealing}
          betAmount={bet}
          shoeCount={shoe.length}
        />
        <Controls
          credits={credits}
          bet={bet}
          canBet={canBet}
          canPlay={canPlay}
          onBet={handleBet}
          onDeal={onDeal}
          onHit={onHit}
          onStand={onStand}
          onReset={onResetAll}
        />

        {['player_bust', 'dealer_blackjack', 'player_win', 'dealer_win', 'push', 'player_blackjack'].includes(outcome) && (
          <div className="post-round">
            <button className="primary" onClick={resetRoundState}>Next Round</button>
          </div>
        )}
      </main>

      <footer>
        <div className="foot-left">
          <span>Start with $100 in-game credits. Bets: $5 / $10 / $20 / $50.</span>
        </div>
        <div className="foot-right">
          <span>Made by Atharv Motghare (23/SE/41) & Arman Khan (23/SE/33)</span>
          {playerName && <span className="player"> • Player: {playerName}</span>}
      </div>
      </footer>
      </div>
  );
}
