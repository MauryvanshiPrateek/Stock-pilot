"use client";
import { useEffect, useState } from "react";
type ApiState = "checking" | "online" | "offline";
const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";
export default function HomePage() {
  const [apiState, setApiState] = useState<ApiState>("checking");
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${apiBase}/health`, { signal: controller.signal }).then((response) => {
      if (!response.ok) throw new Error("API health check failed");
      setApiState("online");
    }).catch((error: unknown) => {
      if (error instanceof Error && error.name === "AbortError") return;
      setApiState("offline");
    });
    return () => controller.abort();
  }, []);
  const statusText = { checking: "Checking API", online: "API connected", offline: "API unavailable" }[apiState];
  return <main className="min-h-screen bg-canvas text-ink"><div className="mx-auto flex min-h-screen max-w-7xl">
    <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-7 md:block">
      <div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600 text-lg font-bold text-white">S</div><div><p className="font-bold tracking-tight">StockPilot</p><p className="text-xs text-slate-500">Inventory workspace</p></div></div>
      <p className="mt-12 text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</p><div className="mt-3 rounded-lg bg-blue-50 px-3 py-2.5 text-sm font-semibold text-blue-700">Overview</div>
      <div className="mt-2 rounded-lg px-3 py-2.5 text-sm text-slate-400">Products · coming next</div><div className="mt-1 rounded-lg px-3 py-2.5 text-sm text-slate-400">Stock movements · planned</div><div className="mt-1 rounded-lg px-3 py-2.5 text-sm text-slate-400">Reports · planned</div><div className="mt-1 rounded-lg px-3 py-2.5 text-sm text-slate-400">Settings · planned</div>
      <div className="pt-16 text-xs leading-5 text-slate-400">Phase 1 foundation<br/>Version 0.1.0</div>
    </aside>
    <section className="flex-1 p-6 sm:p-10"><header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-slate-500">Workspace / Overview</p><h1 className="mt-2 text-3xl font-bold tracking-tight">Good to see you.</h1><p className="mt-2 text-sm text-slate-500">Your inventory workspace is being set up.</p></div>
      <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm"><span className={`h-2 w-2 rounded-full ${apiState === "online" ? "bg-emerald-500" : apiState === "offline" ? "bg-rose-500" : "bg-amber-400"}`}/><span className="text-slate-600">{statusText}</span></div></header>
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm"><div className="max-w-2xl"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">PHASE 1 · FOUNDATION</span><h2 className="mt-5 text-2xl font-bold tracking-tight">The foundation is in place. Next, we build inventory.</h2><p className="mt-3 leading-7 text-slate-600">This is the initial application shell, not a live inventory dashboard yet. Authentication, products, stock movements, alerts and analytics will be added in later phases.</p>
      <div className="mt-7 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-slate-50 p-4"><p className="text-sm font-semibold">Frontend</p><p className="mt-1 text-sm text-slate-500">Next.js · React · TypeScript · Tailwind</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="text-sm font-semibold">Backend</p><p className="mt-1 text-sm text-slate-500">FastAPI · SQLAlchemy · PostgreSQL</p></div></div></div></div>
      <footer className="mt-8 text-xs text-slate-400">StockPilot is in active development. No inventory or business data is being displayed yet.</footer></section>
  </div></main>;
}
