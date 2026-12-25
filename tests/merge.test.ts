import { describe, expect, it } from 'vitest';
import { merge } from '../src/merge';

describe('merge', () => {
  it('merges three non-empty sorted arrays into ascending order', () => {
    const c1 = [0, 3, 5, 8];
    const c2 = [1, 2, 6, 9];
    const c3 = [10, 7, 4, 0];

    expect(merge(c1, c2, c3)).toEqual([0, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('returns an empty array when all three inputs are empty', () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it('handles when one or two collections are empty', () => {
    expect(merge([1, 4, 7], [], [])).toEqual([1, 4, 7]);
    expect(merge([], [0, 2, 5], [])).toEqual([0, 2, 5]);
    expect(merge([], [], [9, 3, 0])).toEqual([0, 3, 9]);
    expect(merge([1, 5], [], [6, 2, 0])).toEqual([0, 1, 2, 5, 6]);
    expect(merge([], [1, 5], [6, 2, 0])).toEqual([0, 1, 2, 5, 6]);
    expect(merge([1, 5], [0, 2, 6], [])).toEqual([0, 1, 2, 5, 6]);
  });

  it('handles single-element arrays', () => {
    expect(merge([5], [2], [8])).toEqual([2, 5, 8]);
    expect(merge([0], [0], [0])).toEqual([0, 0, 0]);
  });

  it('preserves duplicate values within and across arrays', () => {
    const c1 = [0, 2, 2, 5];
    const c2 = [2, 3, 5, 5];
    const c3 = [5, 4, 2, 0];

    expect(merge(c1, c2, c3)).toEqual([0, 0, 2, 2, 2, 2, 3, 4, 5, 5, 5, 5]);
  });

  it('handles arrays with completely disjoint value ranges', () => {
    const c1 = [0, 1, 2];
    const c2 = [10, 11, 12];
    const c3 = [22, 21, 20];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 10, 11, 12, 20, 21, 22]);
  });

  it('handles arrays of uneven lengths', () => {
    const c1 = [1];
    const c2 = [0, 2, 4, 6, 8, 10, 12];
    const c3 = [9, 3];

    expect(merge(c1, c2, c3)).toEqual([0, 1, 2, 3, 4, 6, 8, 9, 10, 12]);
  });

  it('does not mutate input arrays', () => {
    const c1 = [0, 2, 4];
    const c2 = [1, 3, 5];
    const c3 = [6, 2, 0];

    merge(c1, c2, c3);

    expect(c1).toEqual([0, 2, 4]);
    expect(c2).toEqual([1, 3, 5]);
    expect(c3).toEqual([6, 2, 0]);
  });

  it('handles large arrays efficiently in linear time', () => {
    const size = 10_000;
    const c1: number[] = [];
    const c2: number[] = [];
    const c3: number[] = [];

    for (let i = 0; i < size; i++) {
      c1.push(i * 3);
      c2.push(i * 3 + 1);
      c3.push((size - 1 - i) * 3 + 2);
    }

    const result = merge(c1, c2, c3);

    expect(result.length).toBe(size * 3);
    for (let i = 0; i < result.length; i++) {
      expect(result[i]).toBe(i);
    }
  });
});
