import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Caderno Vivo — Entrar" },
      { name: "description", content: "Entre no seu caderno de estudos." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { user, login, register } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"entrar" | "cadastrar">("entrar");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    navigate({ to: "/" });
    return null;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const fn = tab === "entrar" ? login : register;
    const err = await fn(username, password);
    if (err) setError(err);
    setSubmitting(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-paper p-4">
      <div className="paper-card w-full max-w-sm p-8" style={{ transform: "rotate(-0.4deg)" }}>
        {/* fita crepe */}
        <span
          className="tape-strip"
          style={{ top: "-10px", left: "30%", width: "80px", height: "16px", transform: "rotate(-3deg)" }}
        />

        <h1 className="font-display text-4xl text-ink">Caderno Vivo</h1>
        <p className="mt-1 font-body text-sm text-muted-foreground">Seu caderno de estudos</p>

        {/* tabs */}
        <div className="mt-6 flex gap-1 rounded-sm bg-secondary p-1">
          <button
            onClick={() => setTab("entrar")}
            className="flex-1 rounded-sm px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors"
            style={{
              background: tab === "entrar" ? "var(--card)" : "transparent",
              boxShadow: tab === "entrar" ? "var(--shadow-paper)" : "none",
            }}
          >
            entrar
          </button>
          <button
            onClick={() => setTab("cadastrar")}
            className="flex-1 rounded-sm px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors"
            style={{
              background: tab === "cadastrar" ? "var(--card)" : "transparent",
              boxShadow: tab === "cadastrar" ? "var(--shadow-paper)" : "none",
            }}
          >
            cadastrar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              usuário
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-sm border border-parchment/70 bg-paper/60 px-3 py-2 font-body text-sm text-ink outline-none ring-terracotta/50 focus:ring-2"
              placeholder="seu nome de usuário"
              autoComplete="username"
            />
          </div>
          <div>
            <label className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              senha
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-sm border border-parchment/70 bg-paper/60 px-3 py-2 font-body text-sm text-ink outline-none ring-terracotta/50 focus:ring-2"
              placeholder="sua senha"
              autoComplete={tab === "entrar" ? "current-password" : "new-password"}
            />
          </div>

          {error && (
            <p className="rounded-sm bg-destructive/10 px-3 py-2 font-body text-sm text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-sm bg-terracotta px-4 py-3 font-display text-xl text-terracotta-foreground shadow-paper transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {submitting ? "..." : tab === "entrar" ? "entrar" : "criar cadastro"}
          </button>
        </form>

        <p className="mt-4 font-body text-xs text-muted-foreground text-center">
          {tab === "entrar"
            ? "Ainda não tem cadastro? Crie um acima."
            : "Já tem conta? Entre acima."}
        </p>
      </div>
    </div>
  );
}
