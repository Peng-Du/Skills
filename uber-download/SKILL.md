---
name: uber-download
description: Batch-download Uber trip invoices (发票) from riders.uber.com using the Chrome DevTools MCP — open the Activity/行程 page, pick the trips that match the user's date range, open each one and click "下载发票 / Download invoice". Use this whenever the user wants Uber invoices, receipts or 发票 for expenses/报销, e.g. "下载上个月的Uber发票", "帮我把11月的优步行程发票都下下来", "get my Uber invoices for Oct 1–15", "UberDownload", even if they don't mention Chrome or DevTools.
---

# UberDownload

Download Uber ride invoices for trips in a date range, by driving the user's already-logged-in
Chrome through the `mcp__chrome-devtools__*` tools. Files go to Chrome's default download folder
(usually `~/Downloads`) with Uber's own UUID filename; the deliverable is the PDFs plus a summary
table telling the user which file belongs to which trip.

## What the site looks like (verified Nov 2026, Chinese UI)

- **Activity list**: `https://riders.uber.com/trips`. Section "过往" (Past) lists trip cards,
  newest first, 5 per page. Each card shows destination (h3), `11月28日 • 下午10:23`, price
  (`€13.94`, sometimes `€32.94 • 1 个停靠点`), and a "帮助" link whose URL contains `jobId=<trip id>`.
- **Load more**: a "更多" (More) button at the bottom. Clicking it navigates to
  `/trips?cursor=...` and the page then shows the next batch of older trips. Don't assume the
  earlier cards are still on screen. The card dates have **no year**, and the card time is the
  **drop-off** time.
- **Trip detail**: `https://riders.uber.com/trips/<trip id>`. Shows the full date with year
  (`下午 10:09, 星期六 十一月 28 2026`, which is the **pickup** time, the authoritative trip date), price, and buttons "查看收据", "重新发送收据", **"下载发票"**.
- **Clicking "下载发票"** downloads a PDF directly — no dialog. The network log shows a GET to
  `tbgs-static.uber.com/.../invoices/.../<uuid>_<uuid>.pdf`, and the file appears in Downloads
  under that same `<uuid>_<uuid>.pdf` name.

If the UI is English, the equivalents are "Past", "More", "Help", "Download invoice". The page
loads asynchronously, so a snapshot taken immediately after navigation can show only empty
buttons — `wait_for` some expected text (e.g. `["€","过往","Past"]`) first.

## Workflow

### 1. Pin down the date range

Turn the user's request into an inclusive `[start, end]` date range. Resolve relative phrases
("上个月", "last week") against today's date and state the resolved range back to the user in
your first message so a misunderstanding is caught early. If they gave no range at all, ask.

### 2. Open the Activity page

`list_pages` first. Reuse an existing riders.uber.com tab if there is one (`select_page`),
otherwise use `new_page`. Either way, `navigate_page` to exactly `https://riders.uber.com/trips`.
A leftover tab may be on a trip detail page or an old `?cursor=` page, which would make you
start in the middle of the history. If the page redirects to a login
screen (auth.uber.com), stop and ask the user to log in in that Chrome window — don't try to
enter credentials.

Note the newest PDFs in Downloads now (`ls -t ~/Downloads | head`), so you can tell new files apart later.

### 3. Collect the matching trips

Read `scripts/list_trips.js` once. Then pass its contents to `evaluate_script` as the inline
`function` parameter, with `waitForStableDom: false`. Don't use `sourcePath`: the MCP server
rejects paths outside its workspace roots, and the skill dir is outside them. It returns
`{count, hasMore, trips:[{id, destination, dateText, month, day, year, price, detailUrl}]}`.

Assign years, because the list omits them: walk the trips in order (newest first) starting from
the current year; if a trip's month is *greater* than the previous trip's month, you have crossed
into the previous year, so decrement. (If the very first trip's month is later than the current
month, it already belongs to last year.) The detail page shows the real year, and step 4 checks it.

Accumulate the trips page by page. Run the extractor, add its trips to your running list
(de-duplicated by `id`), then click "更多" (get its uid from a snapshot). `wait_for` the page to
re-render, and run the extractor again. Stop when the oldest trip seen is earlier than `start`,
or when `hasMore` is false. Keep the year inference running across pages. Then filter to trips
whose date falls in `[start, end]`. Card dates are drop-off times, so keep any trip within a day
of either boundary as a candidate and let the detail page's pickup date decide.

Show the user the matched list (date, destination, price) before downloading. If it's more than
~15 trips, ask them to confirm. Otherwise just proceed.

### 4. Download each invoice

For each matched trip:

1. `navigate_page` to its `detailUrl`.
2. `wait_for` `["下载发票","Download invoice"]`. Its result already includes a snapshot, so no
   separate `take_snapshot` is needed.
3. Check the date line in that snapshot (pickup time, with year). If it's outside the range,
   skip this trip and note it. That happens when year inference went wrong or when a boundary
   trip crossed midnight.
4. Click the "下载发票" button by its uid.
5. Confirm the download by checking for a new `.pdf` in `~/Downloads` (`ls -t ~/Downloads | head -3`)
   that wasn't there before. It usually appears within about 3 s. Right after the click, the
   network log only shows the invoice request as `[pending]`, so the file listing is the
   reliable check. Record which filename belongs to this trip, since the UUID names are
   otherwise meaningless.

Do the trips one at a time. Firing several clicks in a row without checking each one makes it impossible to
match a file to its trip, and a silent failure goes unnoticed.

Things that can happen per trip, and what to do:
- **No "下载发票" button** (cancelled trip, $0 trip, or the invoice isn't ready yet, which happens
  for trips from the last few hours): skip it, and record the reason as what the page shows.
- **Chrome asks "allow multiple downloads"**: tell the user to click Allow in the browser, then
  retry that trip.
- **The click succeeds but no PDF arrives within a few seconds**: retry once, then mark it failed.

### 5. Report

Finish with a table, so the user can file the PDFs for expenses without opening each one:

| 日期 | 目的地 | 金额 | 文件 | 状态 |
|---|---|---|---|---|
| 2026-11-28 22:09 | Calle de Obanos 7 | €13.94 | fbdcd39b-…_040b276b-….pdf | ✅ |
| 2026-11-24 15:23 | H3C Spain | €32.94 | — | ⚠️ 无“下载发票”按钮 |

Then give the totals (count of trips downloaded and sum per currency) and the download folder path. Reply in the
user's language.

## Notes

- Work only in the user's existing logged-in session. This skill reads trips and downloads
  documents. It must never click "重新发送收据", change ratings, request help, or book rides.
- Uber Eats orders do not appear on riders.uber.com, so this skill doesn't cover them.
- If the page structure has changed and the extractor returns 0 trips while cards are visible,
  fall back to `take_snapshot`. Cards are the `heading level=3` + date + price + "帮助" link groups,
  and the trip id is the `jobId` parameter in the help link.
