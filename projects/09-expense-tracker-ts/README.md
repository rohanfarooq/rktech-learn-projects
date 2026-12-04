# Build an Expense Tracker with React + TypeScript (Full Course)

**Video:** [Build an Expense Tracker with React + TypeScript (Full Course)](https://youtu.be/exzwMVFBC20)  
**Goes live:** Fri Dec 4, 2026, 7:00 PM PKT  
**Status:** Live

![Video thumbnail](docs/thumbnail.png)

## What you build

Add income and expenses with a category, see the balance update live, filter by month, and view a spending pie chart plus an income-vs-expenses bar chart by month. Data survives a refresh because it is saved in `localStorage` through a generic `useLocalStorage<T>` hook. A type guard checks the saved JSON before the app trusts it. Amounts are converted with `Number()` so the total stays a number.

`demo-js-bug/` is the plain JavaScript version from the video. It saves the amount as a string, so the total concatenates and `formatMoney` crashes when it calls `.toFixed()`. `basics/` holds the short TypeScript basics and mistakes examples from the video.

## Tech

React 19.3.1, Vite 8.3.8 (react-ts), TypeScript 7.0.2 (strict is on by default), Tailwind CSS 4.3.5, Recharts 3.11.1, `localStorage`

## How to run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts: `npm run build` for a production build (`tsc -b && vite build`), `npm run preview` to preview it, `npm run lint` to lint with Oxlint.

The plain JavaScript crash demo:

```bash
cd demo-js-bug
npm install
npm run dev
```

Add an expense. The page throws when the summary formats the total.

The TypeScript examples in `basics/` are not an app. This folder sits inside the project, so TypeScript finds the parent `tsconfig.json`. Pass `--ignoreConfig`:

```bash
cd basics
npx tsc --ignoreConfig --noEmit --strict basics.ts
npx tsc --ignoreConfig --noEmit --strict mistakes.ts
```

`basics.ts` type-checks and exits 0. `mistakes.ts` exits 1. The expected errors, and the line Node prints for `basics.ts`, are in `basics/results.txt`.

## Build steps (same order as the video)

1. **What we're building.** A form, a live balance, a month filter, a transaction list, a Recharts pie chart of spending by category, and a bar chart of income versus expenses by month.
2. **TypeScript basics.** `basics/basics.ts` covers `string`, `number`, `boolean`, arrays, an object type, a function with a return type, a union (`"paid" | "unpaid"`), and a generic `first<T>`.
3. **Mistakes the compiler stops.** `basics/mistakes.ts` assigns a string to a number, reads a property that is not on the type, passes a string to a function that wants a number, and sets a union to a value it does not allow. `results.txt` lists the four errors. That file is supposed to fail.
4. **The plain JavaScript crash.** `demo-js-bug/` saves `amount` as the input string. `0 + "10"` becomes `"010"`, and `formatMoney` calls `.toFixed()` on that string, which throws. The typed app does not allow that.
5. **Create the project.** A Vite + React + TypeScript app (`package.json` scripts: `dev`, `build`, `lint`, `preview`). `build` runs `tsc -b && vite build`. Strict mode is on by default in TypeScript 7.
6. **Tailwind CSS.** Tailwind 4 is wired through the `@tailwindcss/vite` plugin in `vite.config.ts` and `@import "tailwindcss"` in `src/index.css`.
7. **Plan the data.** `src/types.ts` defines `TransactionType` (`"expense" | "income"`), category unions built from `as const` arrays, and a `Transaction` interface. `NewTransaction` is `Omit<Transaction, "id">`. `amount` is a `number`, never a string.
8. **The form.** `TransactionForm` keeps the input text as a string. On submit it runs `const value = Number(amount)` and rejects a value that is not finite and above 0. The saved transaction gets `amount: value`.
9. **Add and delete.** `addTransaction` prepends a new item and sets `id` with `crypto.randomUUID()`. `deleteTransaction` filters by `id`.
10. **A live balance.** `Summary` uses `sumAmounts` so income and expenses are added as numbers. The balance is income minus expenses.
11. **Filter by month.** A `<select>` filters the list by the `YYYY-MM` prefix of each date, or shows all months.
12. **The charts.** `spendingByCategory` groups expenses for the pie chart. `totalsByMonth` builds the income-versus-expenses bars. Both return typed points for Recharts.
13. **Save with a generic hook.** `useLocalStorage<Transaction[]>` reads JSON, runs the `isTransactionList` type guard, and falls back to `[]` when the saved value is missing or the wrong shape. A `useEffect` writes the list back whenever it changes.
14. **Test it.** Add income and expenses, filter by month, refresh the page, and check both charts. In `demo-js-bug`, the same add crashes.

## Channel

This project is from [RKTech Learn](https://www.youtube.com/@rktech_learn), a YouTube channel that teaches coding to complete beginners.
