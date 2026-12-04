# Plain JavaScript expense tracker (the crash from the video)

**Video:** [Build an Expense Tracker with React + TypeScript (Full Course)](https://youtu.be/exzwMVFBC20)  
**Goes live:** Fri Dec 4, 2026, 7:00 PM PKT  
**Status:** Live  
**Finished app:** [Build an Expense Tracker with React + TypeScript](../)

## The bug

The amount box is a string. `handleSubmit` saves that string as `amount`. Adding strings concatenates them, so an expense of 10 becomes `"010"` (the leading 0 is the reduce's starting value). `formatMoney` then calls `.toFixed()` on the string, and the page crashes.

The TypeScript app in the parent folder types `amount` as `number`, converts the input with `Number()`, and rejects anything that is not a number above 0.

## How to run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173). Add an expense and watch the summary throw.

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.
