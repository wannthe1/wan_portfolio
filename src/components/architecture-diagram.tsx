import { Fragment } from "react";
import type { ArchitectureLayer } from "@/data/portfolio";

/**
 * Layered component-flow diagram, pure CSS + inline SVG connectors.
 * Horizontal on large screens, vertical on mobile.
 */
function Connector() {
  return (
    <div aria-hidden className="flex items-center justify-center text-fg-subtle lg:px-1">
      {/* Vertical (mobile) */}
      <svg viewBox="0 0 24 40" className="h-10 w-6 lg:hidden">
        <line x1="12" y1="2" x2="12" y2="32" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" className="animate-[dash_1.2s_linear_infinite]" />
        <path d="M6 30 L12 37 L18 30" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* Horizontal (desktop) */}
      <svg viewBox="0 0 48 24" className="hidden h-6 w-12 lg:block">
        <line x1="2" y1="12" x2="40" y2="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" className="animate-[dash_1.2s_linear_infinite]" />
        <path d="M38 6 L45 12 L38 18" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function ArchitectureDiagram({ layers }: { layers: ArchitectureLayer[] }) {
  return (
    <figure className="card overflow-hidden">
      <div className="relative p-5 sm:p-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <ol className="relative flex flex-col items-stretch lg:flex-row lg:items-center">
          {layers.map((layer, i) => (
            <Fragment key={layer.name}>
              {i > 0 && <Connector />}
              <li className="flex-1">
                <p className="mb-3 font-mono text-[11px] tracking-wider text-fg-subtle uppercase">
                  <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {layer.name}
                </p>
                <ul className="space-y-2.5 rounded-2xl border border-dashed border-border-strong bg-bg/60 p-3 backdrop-blur-sm">
                  {layer.nodes.map((node) => (
                    <li
                      key={node.id}
                      className="rounded-xl border border-border bg-bg-elevated px-4 py-3 shadow-sm transition-colors hover:border-accent"
                    >
                      <p className="text-sm font-medium">{node.label}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-fg-subtle">{node.detail}</p>
                    </li>
                  ))}
                </ul>
              </li>
            </Fragment>
          ))}
        </ol>
      </div>
      <figcaption className="border-t border-border px-5 py-3 font-mono text-xs text-fg-subtle sm:px-8">
        fig. component flow · {layers.map((l) => l.name).join(" → ")}
      </figcaption>
    </figure>
  );
}
