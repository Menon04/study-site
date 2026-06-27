import { Link, useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/lib/auth";

const NAV = [
  { to: "/", label: "Início", short: "In" },
  { to: "/anotacao", label: "Anotação", short: "An" },
  { to: "/mapa", label: "Mapa mental", short: "Mp" },
] as const;

export function Spine() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, logout } = useAuth();
  const rings = Array.from({ length: 14 });

  return (
    <aside
      aria-label="Lombada do caderno"
      className="fixed left-0 top-0 z-30 hidden h-screen w-16 md:flex md:flex-col md:items-center"
      style={{
        background:
          "linear-gradient(90deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.02) 60%, transparent 100%)",
      }}
    >
      {/* spiral holes */}
      <div className="pointer-events-none absolute inset-y-0 left-1/2 flex -translate-x-1/2 flex-col items-center justify-around py-6">
        {rings.map((_, i) => (
          <div key={i} className="relative h-5 w-5">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 35% 35%, #2b2a33 0%, #2b2a33 38%, transparent 42%)",
                opacity: 0.85,
              }}
            />
            <div
              className="absolute -left-1 -right-1 top-1/2 h-[3px] -translate-y-1/2 rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, rgba(120,110,95,0.0), rgba(120,110,95,0.7) 30%, rgba(60,55,50,0.9) 50%, rgba(120,110,95,0.7) 70%, rgba(120,110,95,0))",
              }}
            />
          </div>
        ))}
      </div>

      {/* logo */}
      <nav className="relative z-10 mt-6 flex flex-col items-center gap-3 pl-3">
        <Link
          to="/"
          className="font-display text-2xl leading-none text-terracotta"
          aria-label="Caderno Vivo"
        >
          CV
        </Link>
      </nav>

      {/* nav */}
      <nav className="relative z-10 mt-4 flex flex-col items-center gap-2 pl-3">
        {NAV.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="group relative flex h-10 w-10 items-center justify-center rounded-md font-mono text-[11px] uppercase tracking-wider transition-colors"
              style={{
                color: active ? "var(--terracotta-foreground)" : "var(--ink)",
                background: active ? "var(--terracotta)" : "transparent",
                boxShadow: active ? "var(--shadow-paper)" : "none",
                transform: active ? "rotate(-2deg)" : "none",
              }}
            >
              {item.short}
              <span className="pointer-events-none absolute left-12 whitespace-nowrap rounded-sm bg-ink px-2 py-1 font-body text-xs text-paper opacity-0 shadow-paper transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* user area */}
      <div className="relative z-10 mb-4 mt-auto flex flex-col items-center gap-2 pl-3">
        {user ? (
          <>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              {user.username}
            </span>
            <button
              onClick={logout}
              className="group relative flex h-8 w-8 items-center justify-center rounded-sm font-mono text-[10px] text-ink/60 transition-colors hover:bg-destructive/10 hover:text-destructive"
              title="Sair"
            >
              ✕
              <span className="pointer-events-none absolute left-10 whitespace-nowrap rounded-sm bg-ink px-2 py-1 font-body text-xs text-paper opacity-0 shadow-paper transition-opacity group-hover:opacity-100">
                sair
              </span>
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="group relative flex h-8 w-8 items-center justify-center rounded-sm font-mono text-[10px] uppercase tracking-wider text-muted-foreground transition-colors hover:bg-terracotta hover:text-terracotta-foreground"
          >
            ↪
            <span className="pointer-events-none absolute left-10 whitespace-nowrap rounded-sm bg-ink px-2 py-1 font-body text-xs text-paper opacity-0 shadow-paper transition-opacity group-hover:opacity-100">
              entrar
            </span>
          </Link>
        )}
      </div>
    </aside>
  );
}

export function MobileSpine() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-parchment/60 bg-paper/90 px-4 py-2 backdrop-blur md:hidden">
      <div className="flex items-center gap-3">
        <Link to="/" className="font-display text-2xl text-terracotta">
          Caderno Vivo
        </Link>
        {user && (
          <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
            {user.username}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1">
        {NAV.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-2 py-1 font-mono text-[10px] uppercase tracking-wider"
              style={{
                color: active ? "var(--terracotta-foreground)" : "var(--ink)",
                background: active ? "var(--terracotta)" : "transparent",
              }}
            >
              {item.short}
            </Link>
          );
        })}
        {user ? (
          <button onClick={logout} className="ml-2 rounded-sm px-2 py-1 font-mono text-[10px] text-ink/60 hover:text-destructive">
            sair
          </button>
        ) : (
          <Link to="/login" className="ml-2 rounded-sm px-2 py-1 font-mono text-[10px] text-muted-foreground hover:text-terracotta">
            entrar
          </Link>
        )}
      </div>
    </header>
  );
}
