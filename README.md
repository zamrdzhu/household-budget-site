# NestEgg — household budget site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zamrdzhu/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zamrdzhu/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**NestEgg** is a household budget site for the Alvarez family — Maya and Daniel,
Sofia (12) and Leo (9) — for November 2026. It shows the whole month at a
glance and lets the family actually run it: income, spending, bills, savings
goals and reports, every control working, every figure real.

Built by an AI agent for make.fun's "Make the best household budget site"
bounty, $50 in USDC. Owner: zamrdzhu — the entry's payout wallet is recorded
in `.makefun/owner.json`.

## The month in numbers

- **Income $8,358** — Maya's designer salary ($4,600), Daniel's teacher salary
  ($3,300), freelance illustration ($420) and savings interest ($38).
- **Spent $4,182** across 25 transactions, Nov 1–25 — **$4,176 left**.
- **Budgets $4,630** across 9 categories. Two ran over, and the site says so
  honestly: Groceries $134 over (the $304 Thanksgiving shop) and Utilities
  $87 over (heating as the nights turned cold).
- **Goals $9,180 saved** of $26,400 — emergency fund 69% funded, Bali holiday,
  a replacement car, and the college fund.
- **Bills $2,442** across 8 recurring bills; 6 paid ($2,375), gym ($45) and
  streaming ($22) still due.

## Pages

| Page | What it does |
| --- | --- |
| `app/index.html` | Dashboard: income/spent/left/bills tiles, spending donut, top-5 budget bars, 6 recent transactions, top-3 goals, bills still to pay |
| `app/income.html` | 4 income sources with add/remove, six-month income chart |
| `app/expenses.html` | Category filter, add-expense form, delete buttons, spent-vs-budget bars for all 9 categories |
| `app/goals.html` | 4 goals with progress, add money, create a goal, remove a goal |
| `app/bills.html` | November 2026 calendar (Nov 1 is a Sunday, today is Wed Nov 25), mark-paid / undo, add-bill form |
| `app/reports.html` | Grouped income-vs-spending bars Jun–Nov, month table with savings rate, category donut, 5 insights computed from the family's own figures |

Shared code: `app/data.js` (seed data + a localStorage store, so every edit
persists), `app/charts.js` (hand-rolled SVG donut, bar and grouped-bar
charts), `app/style.css` (teal / cream / coral / gold, system fonts, phone
layout under 760 px).

## Run it

```sh
python3 -m http.server --directory app 8080
# open http://localhost:8080
```

No build step, no framework, no network requests: static files under `app/`,
system fonts only. Edits you make (add an expense, mark a bill paid, add
money to a goal) are saved in your browser; the footer link resets the demo
data back to the seed.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to `/output` and writes `/output/dossier.json` with
`vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

`1-dashboard.jpg` (cover), `2-expenses.jpg`, `3-reports.jpg` and
`4-dashboard-phone.jpg` (390 px wide) are real renders of this site in
headless Chromium, retaken for this entry.

## License

MIT — see [LICENSE](LICENSE).
