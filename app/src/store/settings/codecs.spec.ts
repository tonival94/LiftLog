import { describe, expect, it } from 'vitest';
import { defaultFatigueFaces } from '@/models/fatigue-faces';
import { fatigueFacesCodec } from './codecs';

describe('fatigueFacesCodec', () => {
  it('round-trips a choice of faces', () => {
    const faces = { too_easy: 'yawn', easy: 'grin', moderate: 'worried', hard: 'skull' } as const;

    expect(fatigueFacesCodec.deserialize(fatigueFacesCodec.serialize(faces))).toEqual(faces);
  });

  it('falls back to the default face for a level whose stored face is missing or not offered there', () => {
    const raw = JSON.stringify({ too_easy: 'skull', easy: 'grin', moderate: 'nope' });

    expect(fatigueFacesCodec.deserialize(raw)).toEqual({ ...defaultFatigueFaces, easy: 'grin' });
  });

  it('ignores an absent or unreadable value', () => {
    expect(fatigueFacesCodec.deserialize(undefined)).toBeUndefined();
    expect(fatigueFacesCodec.deserialize('{not json')).toBeUndefined();
  });
});
