# TypeScript 3-Way Merge (`ts-merge-sorted-arrays`)

A TypeScript project implementing `merge(collection_1, collection_2, collection_3)` to combine three pre-sorted integer arrays into a single ascending array **without using any sort function**.

## Problem Statement

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

- `collection_1`: already sorted ascending (`min(0)` to `max`)
- `collection_2`: already sorted ascending (`min(0)` to `max`)
- `collection_3`: already sorted descending (`max` to `min(0)`)
- **Constraint**: Do not use any `sort` function.

## Approach

`src/merge.ts` uses a single-pass **3-way merge**:
- Pointer `i` walks `collection_1` from `0` to `length - 1` (ascending).
- Pointer `j` walks `collection_2` from `0` to `length - 1` (ascending).
- Pointer `k` walks `collection_3` from `length - 1` down to `0` (ascending).

At each iteration, the smallest of the three current elements is written to the output array and its pointer advances.

- **Time Complexity**: $O(n_1 + n_2 + n_3)$
- **Space Complexity**: $O(n_1 + n_2 + n_3)$ for the result ($O(1)$ auxiliary space, input arrays are not mutated).

## Project Structure

```text
ts-merge-sorted-arrays/
├── src/
│   ├── merge.ts         # Core merge() implementation
│   └── index.ts         # Entry point / runnable demo
├── tests/
│   └── merge.test.ts    # Vitest unit test suite
├── package.json
├── tsconfig.json
└── vitest.config.ts
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18+ (tested on v22)
- npm v9+

## Setup & Usage

### 1. Install dependencies

```bash
npm install
```

### 2. Execute the code

Builds the TypeScript source (`dist/`) and runs the demo entry point:

```bash
npm start
```

### 3. Run unit tests

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with code coverage
npm run test:coverage

# Type-check only
npm run typecheck
```
