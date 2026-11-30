// Run on https://riders.uber.com/trips via chrome-devtools evaluate_script — paste this file's
// contents as the inline `function` param (sourcePath is rejected outside the MCP workspace roots).
// Returns the trip cards on the current page (newest first), plus whether a
// "load more" button exists. Trip id comes from the card's help link (?jobId=...), which is
// the same id used by the detail page https://riders.uber.com/trips/{id}.
() => {
  const links = [...document.querySelectorAll('a[href*="jobId="]')];
  const seen = new Set();
  const trips = [];
  for (const a of links) {
    const id = new URL(a.href).searchParams.get('jobId');
    if (!id || seen.has(id)) continue;
    seen.add(id);
    // Walk up to the largest ancestor that still contains only this one trip.
    let card = a;
    while (card.parentElement &&
           card.parentElement.querySelectorAll('a[href*="jobId="]').length === 1) {
      card = card.parentElement;
    }
    const lines = card.innerText.split('\n').map(s => s.trim()).filter(Boolean);
    const dateLine = lines.find(l => l.includes('•') && /\d/.test(l)) || '';
    const priceLine = lines.find(l => /[€$£¥]|EUR|USD|CNY|RMB/.test(l) && l !== dateLine) || '';
    // Chinese UI: "11月28日 • 下午10:23"; English UI: "Nov 28 • 10:23 PM"
    let month = null, day = null;
    let m = dateLine.match(/(\d{1,2})月(\d{1,2})日/);
    if (m) { month = +m[1]; day = +m[2]; }
    else {
      const en = dateLine.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})/i);
      if (en) {
        month = 'janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(en[1].toLowerCase().slice(0, 3)) / 3 + 1;
        day = +en[2];
      }
    }
    const yearMatch = dateLine.match(/(20\d\d)/);
    trips.push({
      id,
      destination: lines[0] || '',
      dateText: dateLine,
      month, day,
      year: yearMatch ? +yearMatch[1] : null, // usually null; infer it (see SKILL.md)
      price: priceLine,
      detailUrl: `https://riders.uber.com/trips/${id}`,
    });
  }
  const moreLabels = ['更多', 'More', 'Load more', 'Show more'];
  const hasMore = [...document.querySelectorAll('button')]
    .some(b => moreLabels.includes(b.innerText.trim()));
  return { count: trips.length, hasMore, trips };
}
