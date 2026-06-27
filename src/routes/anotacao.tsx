import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { useState } from "react";
import { RequireAuth } from "@/lib/auth";

export const Route = createFileRoute("/anotacao")({
  head: () => ({
    meta: [
      { title: "Caderno Vivo — Anotação" },
      { name: "description", content: "Escreva e organize um tópico como numa folha de caderno." },
    ],
  }),
  component: Anotacao,
});

const tabs = [
  { label: "Visão geral", color: "var(--terracotta)" },
  { label: "Coração", color: "var(--sage)" },
  { label: "Pulmões", color: "var(--highlight)" },
  { label: "Rins", color: "var(--parchment)" },
  { label: "Revisão", color: "var(--ink)" },
];

function Anotacao() {
  const [active, setActive] = useState(1);
  const [focusMin, setFocusMin] = useState(14);

  return (
    <RequireAuth>
      <PageShell>
        <div className="mx-auto flex max-w-7xl gap-6 px-3 py-8 md:px-8">
          {/* tabs / divisórias */}
          <aside className="hidden w-44 shrink-0 flex-col gap-2 pt-12 md:flex">
            <p className="mb-2 pl-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              divisórias
            </p>
            {tabs.map((t, i) => (
              <button
                key={t.label}
                onClick={() => setActive(i)}
                className="relative -mr-3 flex items-center gap-2 rounded-l-md py-2 pl-3 pr-5 text-left font-body text-sm transition-transform"
                style={{
                  background: active === i ? "var(--card)" : "transparent",
                  color: active === i ? "var(--ink)" : "var(--ink)",
                  boxShadow: active === i ? "var(--shadow-paper)" : "none",
                  transform: active === i ? "translateX(-2px)" : "none",
                }}
              >
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: t.color, opacity: active === i ? 1 : 0.5 }}
                />
                {t.label}
              </button>
            ))}
          </aside>

          {/* página */}
          <article className="paper-card relative flex-1 p-8 md:p-12">
            {/* fita crepe topo */}
            <span
              className="tape-strip"
              style={{ top: "-12px", left: "8%", width: "120px", height: "22px", transform: "rotate(-4deg)" }}
            />
            <span
              className="tape-strip"
              style={{ top: "-10px", right: "12%", width: "90px", height: "18px", transform: "rotate(3deg)" }}
            />

            {/* timer pomodoro desenhado */}
            <FocusClock minutes={focusMin} onTick={() => setFocusMin((m) => m + 1)} />

            <header className="mb-6 border-b border-parchment/60 pb-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                fisiologia · página 12
              </p>
              <h1 className="mt-2 text-5xl text-ink">Sistema cardiovascular</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <Tag color="var(--terracotta)">coração</Tag>
                <Tag color="var(--sage)">circulação</Tag>
                <Tag color="var(--highlight)">prova</Tag>
              </div>
            </header>

            <div className="ruled-lines font-body text-[17px] leading-[2rem] text-ink">
              <p>
                O coração funciona como uma{" "}
                <span className="highlight-mark">bomba dupla</span>: o lado direito
                impulsiona sangue pouco oxigenado para os pulmões, e o lado esquerdo
                empurra sangue oxigenado para o resto do corpo.
              </p>
              <p className="mt-6">
                A sequência de despolarização começa no{" "}
                <span className="ink-underline">nó sinoatrial</span>, atravessa os
                átrios, passa pelo nó atrioventricular e desce pelo feixe de His até
                as fibras de Purkinje. Ver também{" "}
                <WikiLink>{"[["}Potencial de ação cardíaco{"]]"}</WikiLink>.
              </p>
              <p className="mt-6">
                Débito cardíaco = frequência cardíaca × volume sistólico. Em repouso
                gira em torno de 5 L/min num adulto saudável.
              </p>
              <p className="mt-6 text-ink/70">
                <em>Anotar depois:</em> revisar a curva de Frank-Starling com diagrama
                e conectar com{" "}
                <WikiLink>{"[["}Pré-carga{"]]"}</WikiLink>.
              </p>
            </div>

            {/* post-it solto */}
            <aside
              className="absolute -right-2 top-32 hidden w-44 -rotate-3 p-4 font-display text-lg text-ink shadow-paper md:block"
              style={{ background: "var(--highlight)" }}
            >
              <span
                className="tape-strip"
                style={{ top: "-10px", left: "30%", width: "50px", height: "14px", transform: "rotate(8deg)" }}
              />
              lembrar: trazer estetoscópio terça
            </aside>

            {/* toolbar */}
            <footer className="mt-10 flex flex-wrap items-center gap-2 border-t border-parchment/60 pt-5">
              <ToolBtn>marca-texto</ToolBtn>
              <ToolBtn>+ flashcard</ToolBtn>
              <ToolBtn>+ post-it</ToolBtn>
              <ToolBtn>nota de voz</ToolBtn>
              <ToolBtn>rabisco</ToolBtn>
              <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                salvo há 2 min
              </span>
            </footer>
          </article>
        </div>
      </PageShell>
    </RequireAuth>
  );
}

function Tag({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span className="relative inline-flex items-center gap-1 rounded-sm bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-ink shadow-paper">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      {children}
      <span
        aria-hidden
        className="absolute -left-1 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border border-ink/40 bg-paper"
      />
    </span>
  );
}

function WikiLink({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      className="font-medium text-terracotta underline decoration-terracotta/40 decoration-wavy underline-offset-4 hover:decoration-terracotta"
    >
      {children}
    </a>
  );
}

function ToolBtn({ children }: { children: React.ReactNode }) {
  return (
    <button className="rounded-sm border border-parchment/70 bg-paper/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:bg-highlight">
      {children}
    </button>
  );
}

function FocusClock({ minutes, onTick }: { minutes: number; onTick: () => void }) {
  return (
    <button
      onClick={onTick}
      title="Timer de foco"
      className="absolute right-6 top-6 flex h-16 w-16 items-center justify-center"
    >
      <svg viewBox="0 0 64 64" className="h-full w-full">
        <circle
          cx="32" cy="32" r="26"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        <line x1="32" y1="32" x2="32" y2="12" stroke="var(--terracotta)" strokeWidth="2" strokeLinecap="round" />
        <line x1="32" y1="32" x2="46" y2="38" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="32" cy="32" r="2" fill="var(--ink)" />
      </svg>
      <span className="absolute -bottom-4 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {minutes} min
      </span>
    </button>
  );
}
