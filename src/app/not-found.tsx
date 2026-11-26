import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/navbar";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-4 text-center">
        <p className="font-mono text-sm text-accent">error 404</p>
        <h1 className="mt-4 text-6xl font-bold tracking-tight sm:text-7xl">Lost in the stack.</h1>
        <div className="card mt-8 w-full p-4 text-left font-mono text-xs leading-relaxed text-fg-muted">
          <p>
            <span className="text-success">$</span> curl -I this-page
          </p>
          <p>HTTP/2 404 · route not found</p>
          <p>
            <span className="text-success">$</span> cd ~ <span className="animate-pulse">▍</span>
          </p>
        </div>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg"
        >
          <ArrowLeft className="size-4" aria-hidden /> Back home
        </Link>
      </main>
    </>
  );
}
