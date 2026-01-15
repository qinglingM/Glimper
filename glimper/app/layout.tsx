import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Glimper",
  description: "Ritual flow prototype"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-10">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="label">Glimper</p>
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                Ritual Oracle Prototype
              </h1>
            </div>
            <nav className="flex flex-wrap gap-3 text-sm">
              <a className="text-slate-600 hover:text-slate-900" href="/gate">
                Gate
              </a>
              <a className="text-slate-600 hover:text-slate-900" href="/my-tapes">
                My Tapes
              </a>
              <a className="text-slate-600 hover:text-slate-900" href="/settings">
                Settings
              </a>
              <a className="text-slate-600 hover:text-slate-900" href="/about">
                About
              </a>
            </nav>
          </header>
          <main className="flex flex-1 flex-col gap-10">{children}</main>
          <footer className="text-xs text-slate-400">
            Seeded rituals. Deterministic results. Single-write tapes.
          </footer>
        </div>
      </body>
    </html>
  );
}
