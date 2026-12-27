"use client";

import { useEffect, useRef } from "react";

type NodeKind = "trigger" | "agent" | "sub" | "if";

type WfNode = {
  t?: NodeKind;
  x: number;
  y: number;
  w?: number;
  i: string;
  c: string;
  name: string;
  sub: string;
};

type WfEdge = [
  from: string,
  to: string,
  count: string,
  path?: string,
  label?: [number, number] | null,
  dash?: boolean,
];

const ICONS: Record<string, string> = {
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
  bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 14h.01M15 14h.01"/>',
  branch: '<path d="M3 12h6l5-6h7M9 12l5 6h7M18 3l3 3-3 3M18 15l3 3-3 3"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  spark: '<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
};

// x,y = centre for square/sub nodes; x = left edge for the agent
const N: Record<string, WfNode> = {
  hook: { t: "trigger", x: 60, y: 120, i: "bolt", c: "#8b5cf6", name: "Webhook", sub: "Trigger" },
  token: { x: 165, y: 120, i: "db", c: "#14b8a6", name: "Supabase", sub: "Database" },
  graph: { x: 270, y: 120, i: "globe", c: "#3b82f6", name: "HTTP Request", sub: "REST API" },
  strip: { x: 375, y: 120, i: "code", c: "#f97316", name: "JavaScript", sub: "Code" },
  agent: { t: "agent", x: 440, y: 120, w: 160, i: "bot", c: "#ec4899", name: "AI Agent", sub: "LLM" },
  model: { t: "sub", x: 470, y: 238, i: "spark", c: "#f97316", name: "Claude", sub: "Chat model" },
  parser: { t: "sub", x: 575, y: 238, i: "spark", c: "#10b981", name: "OpenAI", sub: "Chat model" },
  iff: { t: "if", x: 690, y: 120, i: "branch", c: "#22c55e", name: "If", sub: "Router" },
  preview: { x: 800, y: 50, i: "db", c: "#3b82f6", name: "PostgreSQL", sub: "Database" },
  slack: { x: 800, y: 190, i: "send", c: "#a855f7", name: "Slack", sub: "Notify" },
};

const E: Record<string, WfEdge> = {
  e1: ["hook", "token", "1 item"],
  e2: ["token", "graph", "1 item"],
  e3: ["graph", "strip", "1 item"],
  e4: ["strip", "agent", ""],
  e5: ["agent", "iff", "1 item"],
  eT: ["iff:true", "preview", ""],
  eF: ["iff:false", "slack", ""],
  s1: ["agent", "model", "", "M470 152 V212", null, true],
  s2: ["agent", "parser", "", "M575 152 V212", null, true],
};

const outP = (n: WfNode, port?: string): [number, number] =>
  n.t === "agent"
    ? [n.x + (n.w ?? 0), n.y]
    : n.t === "if"
      ? [n.x + 32, n.y + (port === "false" ? 14 : -14)]
      : [n.x + 32, n.y];

const inP = (n: WfNode): [number, number] =>
  n.t === "agent" ? [n.x - 5, n.y] : [n.x - 37, n.y];

function markup(): string {
  let html =
    "<defs>" +
    '<marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--edge)"/></marker>' +
    '<marker id="arr-ok" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--ok)"/></marker>' +
    Object.entries(ICONS)
      .map(
        ([k, v]) =>
          `<symbol id="i-${k}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${v}</g></symbol>`,
      )
      .join("") +
    "</defs>";

  // Edges
  for (const [id, [f, t, cnt, d, lp, dash]] of Object.entries(E)) {
    const [fid, port] = f.split(":");
    const [sx, sy] = outP(N[fid], port);
    const [ex, ey] = inP(N[t]);
    const k = Math.max(18, Math.abs(ex - sx) / 2);
    const path = d || `M${sx} ${sy} C${sx + k} ${sy} ${ex - k} ${ey} ${ex} ${ey}`;
    const [lx, ly] = lp || [(sx + ex) / 2, (sy + ey) / 2 - 7];
    html += `<path id="${id}" class="e${dash ? " dash" : ""}" d="${path}"/>`;
    html += `<path class="flow" data-for="${id}" d="${path}"/>`;
    if (cnt) html += `<text class="cnt" data-for="${id}" x="${lx}" y="${ly}">${cnt}</text>`;
  }

  // Nodes
  const badge = (x: number, y: number) =>
    `<g class="badge"><circle cx="${x}" cy="${y}" r="7.5" fill="var(--ok)"/><path d="M${x - 3.5} ${y} l2.5 2.5 4.5 -5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>` +
    `<circle class="spin" cx="${x}" cy="${y}" r="6" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="26 12"/>`;

  for (const [id, n] of Object.entries(N)) {
    let g = `<g class="n" id="n-${id}" style="color:${n.c}">`;
    if (n.t === "agent") {
      const w = n.w ?? 0;
      const L = n.x,
        T = n.y - 32;
      g += `<rect class="body" x="${L}" y="${T}" width="${w}" height="64" rx="10"/>`;
      g += `<use href="#i-${n.i}" x="${L + 14}" y="${n.y - 14}" width="28" height="28"/>`;
      g += `<text class="agent-name" x="${L + 52}" y="${n.y - 1}">${n.name}</text><text class="agent-sub" x="${L + 52}" y="${n.y + 14}">${n.sub}</text>`;
      g += `<rect class="port-in" x="${L - 5}" y="${n.y - 6}" width="4" height="12" rx="1"/><circle class="port-out" cx="${L + w}" cy="${n.y}" r="4.5"/>`;
      g += [470, 575]
        .map(
          (x) =>
            `<rect class="diamond" x="${x - 4}" y="${n.y + 28}" width="8" height="8" transform="rotate(45 ${x} ${n.y + 32})"/>`,
        )
        .join("");
      g += badge(L + w - 14, n.y + 18);
    } else if (n.t === "sub") {
      g += `<circle class="body" cx="${n.x}" cy="${n.y}" r="26"/>`;
      g += `<use href="#i-${n.i}" x="${n.x - 12}" y="${n.y - 12}" width="24" height="24"/>`;
      g += `<text class="name" x="${n.x}" y="${n.y + 44}">${n.name}</text><text class="sub" x="${n.x}" y="${n.y + 58}">${n.sub}</text>`;
      g += badge(n.x + 19, n.y + 19);
    } else {
      const L = n.x - 32,
        T = n.y - 32;
      g +=
        n.t === "trigger"
          ? `<path class="body" d="M${n.x} ${T} H${L + 54} a10 10 0 0 1 10 10 V${T + 54} a10 10 0 0 1 -10 10 H${n.x} a32 32 0 0 1 0 -64 Z"/>`
          : `<rect class="body" x="${L}" y="${T}" width="64" height="64" rx="10"/>`;
      g += `<use href="#i-${n.i}" x="${n.x - 14}" y="${n.y - 14}" width="28" height="28"/>`;
      if (n.t === "trigger")
        g += `<use href="#i-bolt" x="${L - 18}" y="${n.y - 7}" width="14" height="14" style="color:var(--accent)"/>`;
      else g += `<rect class="port-in" x="${L - 5}" y="${n.y - 6}" width="4" height="12" rx="1"/>`;
      if (n.t === "if") {
        g += `<circle class="port-out" cx="${L + 64}" cy="${n.y - 14}" r="4.5"/><circle class="port-out" cx="${L + 64}" cy="${n.y + 14}" r="4.5"/>`;
        g += `<text class="branch" x="${L + 72}" y="${n.y - 20}">true</text><text class="branch" x="${L + 72}" y="${n.y + 30}">false</text>`;
      } else g += `<circle class="port-out" cx="${L + 64}" cy="${n.y}" r="4.5"/>`;
      g += `<text class="name" x="${n.x}" y="${n.y + 50}">${n.name}</text><text class="sub" x="${n.x}" y="${n.y + 64}">${n.sub}</text>`;
      g += badge(L + 52, T + 52);
    }
    html += g + "</g>";
  }
  return html;
}

export default function WorkflowDiagram() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;

    svg.innerHTML = markup();
    svg.querySelectorAll<SVGPathElement>(".flow").forEach((f) => {
      const len = f.getTotalLength();
      f.dataset.len = String(len);
      f.style.strokeDasharray = String(len);
      f.style.strokeDashoffset = String(len);
    });

    // Execution playback
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const head = [
      "n:hook", "e:e1", "n:token", "e:e2", "n:graph", "e:e3", "n:strip", "e:e4",
      "r:agent", "n:model", "e:s1", "n:parser", "e:s2", "o:agent", "e:e5", "n:iff",
    ];
    const LIVE = head.concat(["e:eF", "n:slack"]);
    const DRY = head.concat(["e:eT", "n:preview"]);
    const sleep = (ms: number) =>
      new Promise((r) => setTimeout(r, reduce ? 0 : ms));
    const EDGE_MS = 750, NODE_MS = 1000, MODEL_MS = 1300, PAUSE_MS = 3500;
    let runId = 0;
    let dry = false;
    let timer: ReturnType<typeof setTimeout>;

    function reset() {
      svg!.querySelectorAll(".n").forEach((n) => n.classList.remove("run", "ok"));
      svg!.querySelectorAll<SVGPathElement>(".flow").forEach((f) => {
        f.style.transition = "none";
        f.style.opacity = "0";
        f.style.strokeDashoffset = f.dataset.len ?? "0";
      });
      svg!.querySelectorAll(".cnt").forEach((c) => c.classList.remove("show"));
    }

    // Draw the green signal along one wire, then let it fade back to grey
    async function flow(id: string) {
      const f = svg!.querySelector<SVGPathElement>(`.flow[data-for="${id}"]`);
      if (!f) return;
      const cnt = svg!.querySelector(`.cnt[data-for="${id}"]`);
      f.style.transition = "none";
      f.style.strokeDashoffset = f.dataset.len ?? "0";
      f.style.opacity = "1";
      f.getBoundingClientRect(); // commit the start position before animating
      f.style.transition = `stroke-dashoffset ${reduce ? 0 : EDGE_MS}ms cubic-bezier(.45,0,.25,1)`;
      f.style.strokeDashoffset = "0";
      cnt?.classList.add("show");
      await sleep(EDGE_MS);
      f.style.transition = "opacity .6s ease";
      f.style.opacity = "0";
      cnt?.classList.remove("show");
    }

    async function run() {
      clearTimeout(timer);
      const me = ++runId;
      const steps = dry ? DRY : LIVE;
      reset();
      for (const s of steps) {
        if (me !== runId) return;
        const [k, id] = s.split(":");
        if (k === "e") {
          await flow(id);
          continue;
        }
        const n = svg!.querySelector(`#n-${id}`);
        if (!n) continue;
        if (k === "o") {
          n.classList.replace("run", "ok");
          continue;
        }
        n.classList.add("run");
        if (k === "r") {
          await sleep(500);
          continue;
        }
        await sleep(id === "model" || id === "parser" ? MODEL_MS : NODE_MS);
        n.classList.remove("run");
        n.classList.add("ok");
      }
      if (me !== runId) return;
      dry = !dry;
      if (!reduce) timer = setTimeout(run, PAUSE_MS);
    }

    // Start when the canvas scrolls into view
    let io: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        (es) => {
          if (es[0].isIntersecting) {
            io?.disconnect();
            run();
          }
        },
        { threshold: 0.3 },
      );
      io.observe(svg);
    } else {
      run();
    }

    return () => {
      runId++; // stops any in-flight playback
      clearTimeout(timer);
      io?.disconnect();
    };
  }, []);

  return (
    <figure
      className="wf"
      style={{ marginLeft: 0, marginRight: 0 }}
      aria-label="Project intake workflow, n8n-style diagram"
    >
      <div className="wf-scroll">
        <svg
          ref={ref}
          className="wf-svg"
          id="wf"
          viewBox="0 0 860 310"
          role="img"
          aria-label="n8n-style workflow of the tools I use: a Webhook trigger, Supabase, an HTTP Request, JavaScript code, an AI Agent backed by Claude and OpenAI chat models, then an If router that sends to PostgreSQL or Slack."
        />
      </div>
    </figure>
  );
}
