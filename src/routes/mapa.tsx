import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { RequireAuth } from "@/lib/auth";

export const Route = createFileRoute("/mapa")({
  head: () => ({
    meta: [
      { title: "Caderno Vivo — Mapa mental" },
      { name: "description", content: "Veja seus tópicos conectados como num quadro de cortiça." },
    ],
  }),
  component: Mapa,
});

type Node = {
  id: string;
  label: string;
  x: number; y: number;
  color: "terracotta" | "sage" | "highlight" | "paper";
  rotate: number;
};

const nodes: Node[] = [
  { id: "cv",   label: "Sistema cardiovascular", x: 50, y: 38, color: "terracotta", rotate: -2 },
  { id: "pa",   label: "Potencial de ação", x: 22, y: 22, color: "highlight", rotate: 3 },
  { id: "fs",   label: "Frank-Starling", x: 78, y: 28, color: "sage", rotate: -3 },
  { id: "pre",  label: "Pré-carga", x: 80, y: 60, color: "paper", rotate: 2 },
  { id: "dc",   label: "Débito cardíaco", x: 30, y: 70, color: "sage", rotate: -1 },
  { id: "ecg",  label: "Eletrocardiograma", x: 12, y: 55, color: "paper", rotate: 4 },
  { id: "rev",  label: "Para revisar", x: 55, y: 78, color: "highlight", rotate: -4 },
];

const edges: [string, string][] = [
  ["cv", "pa"], ["cv", "fs"], ["fs", "pre"], ["cv", "dc"],
  ["pa", "ecg"], ["dc", "rev"], ["cv", "rev"],
];

const colorMap = {
  terracotta: "var(--terracotta)",
  sage: "var(--sage)",
  highlight: "var(--highlight)",
  paper: "var(--card)",
} as const;

function Mapa() {
  const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <RequireAuth>
      <PageShell>
        <div className="relative h-[calc(100vh-1px)] overflow-hidden md:h-screen">
          <div className="grid-paper absolute inset-0" />

          {/* toolbar */}
          <div className="absolute left-1/2 top-4 z-20 -translate-x-1/2">
            <div
              className="paper-card flex items-center gap-2 px-4 py-2"
              style={{ transform: "rotate(-0.6deg)" }}
            >
              <span className="font-display text-2xl text-ink">Mapa: Fisiologia</span>
              <span className="mx-2 h-5 w-px bg-parchment/70" />
              <button className="rounded-sm px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-ink hover:bg-highlight">
                conectar tópicos
              </button>
              <button className="rounded-sm px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-ink hover:bg-highlight">
                + nó
              </button>
            </div>
          </div>

          {/* svg edges */}
          <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <defs>
              <filter id="rough">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
                <feDisplacementMap in="SourceGraphic" scale="0.6" />
              </filter>
            </defs>
            {edges.map(([a, b], i) => {
              const A = nodeById[a]; const B = nodeById[b];
              const mx = (A.x + B.x) / 2 + (i % 2 === 0 ? 3 : -3);
              const my = (A.y + B.y) / 2 + (i % 2 === 0 ? -2 : 4);
              return (
                <path
                  key={`${a}-${b}`}
                  d={`M ${A.x} ${A.y} Q ${mx} ${my} ${B.x} ${B.y}`}
                  stroke="var(--ink)"
                  strokeWidth="0.35"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.75"
                  filter="url(#rough)"
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>

          {/* nodes */}
          {nodes.map((n) => (
            <div
              key={n.id}
              className="paper-card paper-card-lift absolute -translate-x-1/2 -translate-y-1/2 cursor-grab px-4 py-3 font-body text-sm text-ink active:cursor-grabbing"
              style={{
                left: `${n.x}%`,
                top: `${n.y}%`,
                background: colorMap[n.color],
                transform: `translate(-50%, -50%) rotate(${n.rotate}deg)`,
                maxWidth: "180px",
                clipPath:
                  "polygon(2% 6%, 96% 0%, 100% 92%, 94% 100%, 6% 98%, 0% 8%)",
              }}
            >
              {n.label}
              {n.id === "cv" && (
                <span
                  className="tape-strip"
                  style={{ top: "-10px", left: "30%", width: "50px", height: "14px", transform: "rotate(-6deg)" }}
                />
              )}
            </div>
          ))}

          {/* legenda canto */}
          <div
            className="paper-card absolute bottom-6 right-6 z-10 hidden w-56 p-4 md:block"
            style={{ transform: "rotate(1.5deg)" }}
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              legenda
            </p>
            <ul className="mt-2 space-y-1 font-body text-sm text-ink">
              <li className="flex items-center gap-2"><Dot c="terracotta" /> tópico central</li>
              <li className="flex items-center gap-2"><Dot c="sage" /> conceito ligado</li>
              <li className="flex items-center gap-2"><Dot c="highlight" /> ponto de prova</li>
              <li className="flex items-center gap-2"><Dot c="paper" /> rascunho</li>
            </ul>
            <p className="mt-3 font-display text-base text-ink/80">
              clique num nó para virar página.
            </p>
          </div>
        </div>
      </PageShell>
    </RequireAuth>
  );
}

function Dot({ c }: { c: Node["color"] }) {
  return (
    <span
      className="inline-block h-3 w-3 rounded-full border border-ink/30"
      style={{ background: colorMap[c] }}
    />
  );
}
