/**
 * The flow's final agent returns formatted plain text, not JSON:
 *
 *   === SECTION 1: ACTIONS ===
 *   type: certificate
 *   name: ...
 *
 *   === SECTION 2: PER-JOB CV ACTIONS ===
 *   job: <title> — <company> (<id>)
 *   current score: <n> | fit: <level>
 *
 * This function regex-parses that shape into { actions, jobs }.
 * If the agent's wording drifts, parsing degrades gracefully —
 * callers should always keep the raw text available as a fallback.
 */
export function parseResult(text) {
  if (!text) return { actions: [], jobs: [] };

  const jobs = parseJobs(text);
  const actions = parseActions(text);
  return { actions, jobs };
}

function parseJobs(text) {
  const jobs = [];
  const blocks = text.split(/(?=job:\s)/g).filter((b) => b.trim().startsWith("job:"));

  for (const block of blocks) {
    const header = block.match(/job:\s*(.+?)\s*—\s*(.+?)\s*\(([^)]*)\)/);
    if (!header) continue;

    const scoreLine = block.match(/current score:\s*(\d+)\s*\|\s*fit:\s*([\w-]+)/i);
    const unfixable = block.match(/unfixable:\s*(.+?)(?:\n\n|$)/is);

    jobs.push({
      title: header[1].trim(),
      company: header[2].trim(),
      id: header[3].trim(),
      score: scoreLine ? parseInt(scoreLine[1], 10) : null,
      fit: scoreLine ? scoreLine[2].trim().toLowerCase() : "unknown",
      unfixable: unfixable ? unfixable[1].trim() : null,
      raw: block.trim(),
    });
  }

  return jobs;
}

function parseActions(text) {
  const actions = [];
  const actionSection = text.split(/SECTION\s*2/i)[0];
  const blocks = actionSection.split(/(?=type:\s)/g).filter((b) => b.trim().startsWith("type:"));

  for (const block of blocks) {
    const type = block.match(/type:\s*(.+)/)?.[1]?.trim();
    const name = block.match(/name:\s*(.+)/)?.[1]?.trim();
    const time = block.match(/time:\s*(.+)/)?.[1]?.trim();
    const closesGap = block.match(/closes gap:\s*(.+)/)?.[1]?.trim();
    if (type && name) actions.push({ type, name, time, closesGap });
  }

  return actions;
}
