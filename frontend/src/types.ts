export type Suit = '♠' | '♥' | '♦' | '♣';
export type Rank = 'A' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K';

export type Card = {
  id: string;
  suit: Suit;
  rank: Rank;
};

export type Hand = Card[];

export type RoundOutcome = 'idle' | 'playing' | 'player_bust' | 'dealer_bust' | 'player_blackjack' | 'dealer_blackjack' | 'player_win' | 'dealer_win' | 'push';



