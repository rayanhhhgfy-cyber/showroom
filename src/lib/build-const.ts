import { TEAM } from "@/data/site";
export const NAMES = TEAM.map((t) => t.name.split(" ")[0]);
export const AGENT_HTML = (i: number) =>
  `<span class="ripple"></span><svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 2.5l15 8.2-6.6 1.6-3.1 6.9z"/></svg>${i % 2 === 0 && i / 2 < NAMES.length ? `<span class="tag">${NAMES[i / 2]}</span>` : ""}`;
