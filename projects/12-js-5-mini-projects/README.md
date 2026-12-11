# Learn JavaScript by Building 5 Mini Projects (Beginner Course)

**Video:** [Learn JavaScript by Building 5 Mini Projects (Beginner Course)](https://youtu.be/GL853tTXkwI)  
**Goes live:** Fri Dec 11, 2026, 7:00 PM PKT  
**Status:** Live

![Video thumbnail](docs/thumbnail.png)

## What you build

Five small apps in plain HTML, CSS and JavaScript, with no libraries and nothing to install. `index.html` is a landing page with a link to each project. In the video, all five are checked on a phone and put live on GitHub Pages with one free link.

## The 5 projects

| # | Project | Folder | What it teaches |
| --- | --- | --- | --- |
| 1 | Tip Calculator | [`tip-calculator/`](tip-calculator/) | Variables, reading inputs, turning strings into numbers with `Number()`, and why `"50" + 7.5` gives `507.5`. Shows the tip and total per person. |
| 2 | Color Flipper | [`color-flipper/`](color-flipper/) | Click events, changing the page with the DOM, arrays, and `Math.random()`. Picks a random color from a list (never the same one twice in a row) or a random hex color. |
| 3 | To-Do List | [`todo-list/`](todo-list/) | Functions, creating elements with `createElement`, and saving tasks in `localStorage` with `JSON`. Add, mark done, and delete tasks, with a count of tasks left. Tasks stay after a refresh. |
| 4 | Countdown Timer | [`countdown-timer/`](countdown-timer/) | `setInterval`, `clearInterval`, and `Date`. Start, pause and reset, with the time left worked out from `endTime - Date.now()` so it stays correct in a background tab. |
| 5 | Random Quote App | [`quote-app/`](quote-app/) | `fetch` with `async` / `await`, checking `response.ok`, and `try` / `catch` / `finally` for errors. Loads a random quote from the free [DummyJSON](https://dummyjson.com/quotes/random) API (no key needed). |

## Tech

HTML, CSS, vanilla JavaScript, `localStorage`, `setInterval`, `Date.now()`, the Fetch API, and GitHub Pages

## How to run it

Open `index.html` in your browser and pick a project, or open a project's own `index.html`. You can also serve the folder:

```bash
npx --yes serve .
```

The quote app needs an internet connection, because it loads quotes from an API.

## Build steps (same order as the video)

1. **Setup.** VS Code, a browser, and one folder for all five projects.
2. **Tip calculator: variables, inputs, numbers.** Read the bill, tip % and number of people, convert them with `Number()`, and show the tip and total per person.
3. **Color flipper: events, DOM, arrays.** Listen for clicks, pick a random item from an array, build a random hex color, and change the background color.
4. **To-do list: functions, elements, localStorage.** Keep tasks in an array, draw them with `createElement`, mark them done or delete them, and save them with `localStorage` and `JSON`.
5. **Countdown timer: setInterval, clearInterval, Date.** Count down with a target end time, and make Start, Pause and Reset work.
6. **Random quote app: fetch + async/await.** Load a quote from an API, show a loading state, disable the button while loading, and show a friendly message if the request fails.
7. **Phone check + deploy.** Check all five on a phone, then put them live on GitHub Pages.
8. **Recap + what to learn next.**

## Channel

This project is from [RKTech Learn](https://www.youtube.com/@rktech_learn), a YouTube channel that teaches coding to complete beginners.
