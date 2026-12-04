# TypeScript basics and mistakes

**Video:** [Build an Expense Tracker with React + TypeScript (Full Course)](https://youtu.be/exzwMVFBC20)  
**Goes live:** Fri Dec 4, 2026, 7:00 PM PKT  
**Status:** Live  
**Finished app:** [Build an Expense Tracker with React + TypeScript](../)

Small examples from the video, not a standalone app.

- `basics.ts` covers strings, numbers, booleans, arrays, objects, functions, a union, and a generic. It type-checks.
- `mistakes.ts` writes the same ideas wrong, so the compiler rejects the file.
- `results.txt` is the expected compiler output, and the line Node prints when `basics.ts` runs.

## How to check them

This folder sits inside the app, so TypeScript finds the parent `tsconfig.json`. Pass `--ignoreConfig`:

```bash
npx tsc --ignoreConfig --noEmit --strict basics.ts
npx tsc --ignoreConfig --noEmit --strict mistakes.ts
```

`basics.ts` exits 0. `mistakes.ts` exits 1, with the four errors listed in `results.txt`.

To print the basics line:

```bash
node basics.ts
```
