import type { Card, Hand, Rank, Suit } from '../types';

const SUITS: Suit[] = ['♠', '♥', '♦', '♣'];
const RANKS: Rank[] = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

export type DealResult = {
  shoe: Card[];
  player: Hand;
  dealer: Hand;
};

export function createShuffledShoe(decks: number = 4): Card[] {
  const cards: Card[] = [];
  for (let d = 0; d < decks; d++) {
    for (const suit of SUITS) {
      for (const rank of RANKS) {
        cards.push({ id: `${d}-${suit}-${rank}-${Math.random().toString(36).slice(2, 8)}`, suit, rank });
      }
    }
  }
  // Fisher–Yates shuffle
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export function dealInitialHands(shoe: Card[]): DealResult {
  const player: Hand = [];
  const dealer: Hand = [];
  // Player, Dealer, Player, Dealer
  player.push(shoe.pop() as Card);
  dealer.push(shoe.pop() as Card);
  player.push(shoe.pop() as Card);
  dealer.push(shoe.pop() as Card);
  return { shoe, player, dealer };
}

export function draw(shoe: Card[], hand: Hand): void {
  const card = shoe.pop();
  if (card) hand.push(card);
}

export function handValue(hand: Hand): number {
  let total = 0;
  let aces = 0;
  for (const card of hand) {
    if (card.rank === 'A') {
      aces += 1;
      total += 11;
    } else if (['K', 'Q', 'J'].includes(card.rank)) {
      total += 10;
    } else {
      total += Number(card.rank);
    }
  }
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

export function isBlackjack(hand: Hand): boolean {
  return hand.length === 2 && handValue(hand) === 21;
}

export function dealerPlay(shoe: Card[], dealer: Hand): void {
  while (handValue(dealer) < 17) {
    draw(shoe, dealer);
  }
}

export function settle(player: Hand, dealer: Hand): 'player_win' | 'dealer_win' | 'push' | 'player_blackjack' | 'dealer_blackjack' {
  const pv = handValue(player);
  const dv = handValue(dealer);
  const pBJ = isBlackjack(player);
  const dBJ = isBlackjack(dealer);
  if (pBJ && !dBJ) return 'player_blackjack';
  if (dBJ && !pBJ) return 'dealer_blackjack';
  if (pv > 21) return 'dealer_win';
  if (dv > 21) return 'player_win';
  if (pv > dv) return 'player_win';
  if (dv > pv) return 'dealer_win';
  return 'push';
}

export function formatCard(card: Card): string {
  return `${card.rank}${card.suit}`;
}

