import { describe, expect, it } from 'vitest';
import { merge } from './merge';

describe('merge', () => {
  it('merges three sorted arrays ascending', () => {
    expect(merge([0, 3, 5, 8], [1, 2, 6, 9], [10, 7, 4, 0])).toEqual([
      0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    ]);
  });

  it('handles empty arrays', () => {
    expect(merge([], [], [])).toEqual([]);
    expect(merge([1, 4], [], [])).toEqual([1, 4]);
    expect(merge([], [0, 2], [])).toEqual([0, 2]);
    expect(merge([], [], [9, 3, 0])).toEqual([0, 3, 9]);
  });

  it('handles duplicates, single elements, and uneven lengths', () => {
    expect(merge([0, 2, 2], [2, 5], [5, 2, 0])).toEqual([0, 0, 2, 2, 2, 2, 5, 5]);
    expect(merge([5], [2], [8])).toEqual([2, 5, 8]);
    expect(merge([1], [0, 2, 4, 6, 8], [7, 3])).toEqual([0, 1, 2, 3, 4, 6, 7, 8]);
  });

  it('does not mutate inputs', () => {
    const c1 = [0, 2, 4];
    const c2 = [1, 3, 5];
    const c3 = [6, 2, 0];
    merge(c1, c2, c3);
    expect([c1, c2, c3]).toEqual([[0, 2, 4], [1, 3, 5], [6, 2, 0]]);
  });
});
