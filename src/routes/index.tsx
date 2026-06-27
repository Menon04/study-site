import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { RequireAuth } from "@/lib/auth";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Caderno Vivo — Início" },
      { name: "description", content: "Suas matérias, todas em um caderno só." },
    ],
  }),
  component: Home,
});

type Subject = {
  slug: string;
  title: string;
  blurb: string;
  pages: number;
  total: number;
  color: "terracotta" | "sage" | "highlight" | "ink";
  tag: string;
  rotate: string;
};

const subjects: Subject[] = [
  { slug: "fisiologia", title: "Fisiologia", blurb: "Sistema cardiovascular, respiratório e renal — anotações da semana 3.", pages: 12, total: 20, color: "terracotta", tag: "medicina", rotate: "-1.2deg" },
  { slug: "calculo-ii", title: "Cálculo II", blurb: "Integrais múltiplas, mudança de variáveis, jacobiano.", pages: 7, total: 15, color: "sage", tag: "exatas", rotate: "0.8deg" },
  { slug: "historia-arte", title: "História da arte", blurb: "Do Renascimento ao Barroco — luz, sombra e patronos.", pages: 18, total: 22, color: "highlight", tag: "humanas", rotate: "-0.5deg" },
  { slug: "alemao-b1", title: "Alemão B1", blurb: "Konjunktiv II e vocabulário de viagem.", pages: 5, total: 30, color: "ink", tag: "idiomas", rotate: "1.4deg" },
  { slug: "algoritmos", title: "Algoritmos", blurb: "Programação dinâmica e grafos ponderados.", pages: 9, total: 18, color: "terracotta", tag: "exatas", rotate: "-0.9deg" },
  { slug: "filosofia", title: "Filosofia", blurb: "Estoicismo tardio: Sêneca, Epicteto, Marco Aurélio.", pages: 14, total: 14, color: "sage", tag: "humanas", rotate: "0.6deg" },
];

const colorMap: Record<Subject["color"], string> = {
  terracotta: "var(--terracotta)",
  sage: "var(--sage)",
  highlight: "var(--highlight)",
  ink: "var(--ink)",
};

function Home() {
  return (
    <RequireAuth>
      <PageShell>
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-10 md:py-14">
          <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-display text-6xl text-ink">Suas matérias</h1>
              <p className="mt-2 font-body text-lg text-muted-foreground">
                Seus cadernos, organizados por matéria.
              </p>
            </div>
            <SearchMarker />
          </header>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map((s) => (
              <SubjectCard key={s.slug} subject={s} />
            ))}
          </div>

          {/* post-it "nova matéria" */}
          <button
            className="paper-card paper-card-lift relative mt-10 flex items-center gap-3 px-5 py-4 font-display text-2xl text-ink"
            style={{ background: "var(--highlight)", transform: "rotate(-1deg)" }}
          >
            <span className="tape-strip" style={{ top: "-8px", left: "20%", width: "60px", height: "14px", transform: "rotate(4deg)" }} />
            + nova matéria
          </button>
        </div>
      </PageShell>
    </RequireAuth>
  );
}

function SearchMarker() {
  return (
    <div className="relative flex items-center">
      <span
        className="absolute left-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground pointer-events-none"
        aria-hidden
      >
        buscar
      </span>
      <input
        className="w-44 rounded-sm border-b-2 border-dashed border-parchment bg-transparent pb-1 pl-16 pt-1 font-body text-sm text-ink outline-none transition-all focus:w-56 focus:border-terracotta"
        placeholder="matéria ou tag..."
      />
      <span className="ml-2 font-display text-xl text-terracotta">🔍</span>
    </div>
  );
}

function SubjectCard({ subject }: { subject: Subject }) {
  const pct = Math.round((subject.pages / subject.total) * 100);
  return (
    <Link
      to="/anotacao"
      className="paper-card paper-card-lift group flex flex-col gap-3 p-6"
      style={{ transform: `rotate(${subject.rotate})` }}
    >
      {/* lombada colorida */}
      <span
        className="absolute left-0 top-2 h-4/5 w-1.5 rounded-r-sm"
        style={{ background: colorMap[subject.color] }}
      />
      <div className="flex items-start justify-between pl-3">
        <div>
          <h2 className="font-display text-3xl text-ink">{subject.title}</h2>
          <span
            className="mt-1 inline-block rounded-sm bg-paper px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground shadow-paper"
          >
            {subject.tag}
          </span>
        </div>
      </div>
      <p className="pl-3 font-body text-sm leading-relaxed text-ink/80">{subject.blurb}</p>

      {/* régua de progresso */}
      <div className="mt-auto flex items-center gap-3 pl-3 pt-3">
        <div className="h-2 flex-1 overflow-hidden rounded-sm bg-parchment/40" style={{ background: "repeating-linear-gradient(90deg, var(--parchment) 0, var(--parchment) 2px, transparent 2px, transparent 6px)" }}>
          <div
            className="h-full rounded-sm transition-all"
            style={{ width: `${pct}%`, background: colorMap[subject.color] }}
          />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground whitespace-nowrap">
          {subject.pages}/{subject.total} pág
        </span>
      </div>
    </Link>
  );
}
