import type { SetFatigue } from '@/models/session-models';

export const fatigueLevels: SetFatigue[] = ['too_easy', 'easy', 'moderate', 'hard'];

export const fatigueFaceOptions = {
  too_easy: ['calm', 'content', 'yawn'],
  easy: ['satisfied', 'very_satisfied', 'mood', 'grin'],
  moderate: ['stressed', 'frustrated', 'worried', 'strain'],
  hard: ['very_dissatisfied', 'extremely_dissatisfied', 'skull', 'cry'],
} as const satisfies Record<SetFatigue, readonly string[]>;

export type FatigueFaceId = (typeof fatigueFaceOptions)[SetFatigue][number];

export type FatigueFaces = { [L in SetFatigue]: (typeof fatigueFaceOptions)[L][number] };

export const defaultFatigueFaces: FatigueFaces = {
  too_easy: 'calm',
  easy: 'satisfied',
  moderate: 'stressed',
  hard: 'very_dissatisfied',
};

export function isFatigueFaceFor<L extends SetFatigue>(level: L, face: unknown): face is FatigueFaces[L] {
  return (fatigueFaceOptions[level] as readonly unknown[]).includes(face);
}
