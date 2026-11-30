# uber-download

## Overview

uber-download is a Claude Code skill that batch-downloads Uber ride invoices for a date range, for expense claims. It works through the Chrome DevTools MCP in your existing, logged-in Chrome session:

1. It opens the Activity page at `https://riders.uber.com/trips`.
2. It collects the trips that fall in the requested date range, paging back through the history as needed.
3. It opens each trip and clicks **Download invoice**.
4. It reports which PDF belongs to which trip.

## When to Use This Skill

Use it whenever you want Uber ride invoices or receipts. Example requests:

- "Download my Uber invoices for last month"
- "Get my Uber invoices for Oct 1–15"
- "下载上个月的Uber发票"
- "UberDownload"

You don't need to mention Chrome or DevTools.

## Prerequisites

- The [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) server configured in Claude Code (`mcp__chrome-devtools__*` tools).
- Chrome logged in to riders.uber.com. The skill never enters credentials. If it reaches a login page, it stops and asks you to log in.
- The Uber web UI in Chinese or English. Both are supported.

## How It Works

1. **Resolve the date range.** Relative phrases such as "last month" are turned into an inclusive date range, which is confirmed back to you.
2. **Open the Activity page.** The skill reuses an existing riders.uber.com tab when there is one.
3. **Collect trips.** `scripts/list_trips.js` extracts the trip cards on each page. The skill clicks **More** (更多) until the trips are older than the start date. The list shows no years, so the skill infers them, then confirms each trip's date on its detail page.
4. **Download.** Trips are processed one at a time, and each new PDF in `~/Downloads` is matched to its trip.
5. **Report.** You get a table of date, destination, amount, file name and status, plus totals per currency.

## Output

Invoices are saved to Chrome's default download folder (usually `~/Downloads`) under Uber's own `<uuid>_<uuid>.pdf` file names. The report table tells you which file belongs to which trip.

| Date | Destination | Amount | File | Status |
|---|---|---|---|---|
| 2026-11-28 22:09 | Example Home Address | €13.94 | fbdcd39b-…_040b276b-….pdf | ✅ |
| 2026-11-24 15:23 | Example Office Address | €32.94 | — | ⚠️ No "Download invoice" button |

## Safety

The skill only reads trips and downloads documents. It never resends receipts, changes ratings, requests help or books rides.

## Limitations

- Uber Eats orders do not appear on riders.uber.com and are not covered.
- Trips that are cancelled, cost $0, or ended in the last few hours may have no invoice. These are skipped and reported.
- If Chrome asks to "allow multiple downloads", you need to click **Allow** in the browser.

## Files

| File | Purpose |
|---|---|
| `SKILL.md` | Skill definition and the full workflow |
| `scripts/list_trips.js` | Extracts the trip cards from the Activity page (run via `evaluate_script`) |
