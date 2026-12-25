/**
 * Merges three pre-sorted integer arrays into a single ascending sorted array
 * without using any built-in or custom sort function.
 *
 * Preconditions:
 * - `collection_1` is sorted in ascending order (min to max).
 * - `collection_2` is sorted in ascending order (min to max).
 * - `collection_3` is sorted in descending order (max to min).
 *
 * Algorithm:
 * Performs a single-pass 3-way merge using three pointers:
 * - `i` traverses `collection_1` left-to-right (ascending)
 * - `j` traverses `collection_2` left-to-right (ascending)
 * - `k` traverses `collection_3` right-to-left (ascending)
 *
 * Time Complexity:  O(n1 + n2 + n3)
 * Space Complexity: O(n1 + n2 + n3) for the output array, O(1) auxiliary space
 */
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const len1 = collection_1.length;
  const len2 = collection_2.length;
  const result: number[] = new Array<number>(len1 + len2 + collection_3.length);

  let i = 0;
  let j = 0;
  let k = collection_3.length - 1;
  let out = 0;

  while (i < len1 || j < len2 || k >= 0) {
    const val1 = i < len1 ? collection_1[i] : Infinity;
    const val2 = j < len2 ? collection_2[j] : Infinity;
    const val3 = k >= 0 ? collection_3[k] : Infinity;

    if (val1 <= val2 && val1 <= val3) {
      result[out++] = val1;
      i++;
    } else if (val2 <= val1 && val2 <= val3) {
      result[out++] = val2;
      j++;
    } else {
      result[out++] = val3;
      k--;
    }
  }

  return result;
}
