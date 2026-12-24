"use client";

import { useActionState, useState } from "react";
import { AlertCircle, Check, CheckCircle2, Copy, Info, Loader2, MapPin, Send } from "lucide-react";
import { profile } from "@/data/portfolio";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialIcon } from "@/components/ui/brand-icons";
import AnimatedContent from "@/components/animated-content/AnimatedContent";
import { SocialsLoop } from "@/components/socials-loop";
import StarBorder from "@/components/star-border/StarBorder";
import { T } from "@/components/i18n/t";
import { useLocale, useT } from "@/components/i18n/use-locale";
import { lx, profileTr } from "@/i18n/content";
import { ui } from "@/i18n/ui";

const initialState: ContactState = { status: "idle", message: "" };

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-border bg-bg px-4 py-3 text-left transition-colors hover:border-border-strong"
    >
      <span className="min-w-0">
        <span className="block text-xs text-fg-subtle">
          <T v={ui.email} />
        </span>
        {/* Long addresses wrap before the @ on narrow phones */}
        <span className="font-mono text-sm wrap-anywhere">
          {profile.email.split("@")[0]}
          <wbr />@{profile.email.split("@")[1]}
        </span>
      </span>
      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-muted group-hover:text-fg" aria-live="polite">
        {copied ? (
          <>
            <Check className="size-3.5 text-success" aria-hidden /> <T v={ui.copied} />
          </>
        ) : (
          <>
            <Copy className="size-3.5" aria-hidden /> <T v={ui.copy} />
          </>
        )}
      </span>
    </button>
  );
}

const inputBase =
  "w-full rounded-xl border bg-bg px-4 py-3 text-sm placeholder:text-fg-subtle transition-colors focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent-soft";

export function Contact() {
  const [state, action, pending] = useActionState(sendContact, initialState);
  const err = state.fieldErrors ?? {};
  const field = (k: "name" | "email" | "message") => (err[k] ? "border-red-500/70" : "border-border");
  const locale = useLocale();
  const t = useT();

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        id="contact-title"
        title={<T v={ui.getInTouch} />}
        description={<T v={ui.getInTouchDesc} />}
      />

      {/* Every account, as a clickable logo loop */}
      <div className="mb-12">
        <p className="mb-5 text-center font-mono text-xs tracking-[0.25em] text-fg-subtle uppercase">
          <T v={ui.findMeEverywhere} />
        </p>
        <SocialsLoop />
      </div>

      <AnimatedContent className="grid gap-6 lg:grid-cols-[1fr_1.4fr]" distance={70} blur={4} stagger={0.12} threshold={0.15}>
        <aside className="card flex flex-col gap-3 p-6">
          <h3 className="text-2xl font-extrabold tracking-tight text-accent">
            <T v={ui.findMe} />
          </h3>
          <p className="-mt-1 mb-2 text-sm text-fg-muted">
            <T v={ui.findMeDesc} />
          </p>
          <CopyEmail />
          {profile.socials
            .filter((s) => s.kind === "github" || s.kind === "linkedin")
            .map((s) => (
              <a
                key={s.kind}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-border bg-bg px-4 py-3 transition-colors hover:border-border-strong"
              >
                <span className="flex items-center gap-3">
                  <SocialIcon kind={s.kind} className="size-4 text-fg-muted" />
                  <span className="text-sm">{s.label}</span>
                </span>
                <span className="font-mono text-xs text-fg-subtle">{s.handle}</span>
              </a>
            ))}
          <p className="mt-3 flex items-center gap-2 px-1 font-mono text-xs text-fg-subtle">
            <MapPin className="size-3.5" aria-hidden />
            <T v={lx(profile.location, profileTr.location)} /> · UTC+7
          </p>
        </aside>

        <form action={action} noValidate className="card relative space-y-4 p-6 sm:p-8" aria-describedby="contact-status">
          <h3 className="text-2xl font-extrabold tracking-tight text-accent">
            <T v={ui.sendAMessage} />
          </h3>
          <p className="-mt-2 text-sm text-fg-muted">
            <T v={ui.sendAMessageDesc} />
          </p>
          {/* Lets the server action answer in the visitor's language */}
          <input type="hidden" name="locale" value={locale} />
          {/* Honeypot */}
          <div aria-hidden className="absolute -left-[9999px]">
            <label>
              Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                <T v={ui.name} />
              </label>
              <input
                id="name"
                name="name"
                required
                minLength={2}
                maxLength={100}
                autoComplete="name"
                defaultValue={state.values?.name}
                aria-invalid={!!err.name}
                aria-describedby={err.name ? "name-error" : undefined}
                placeholder={t(ui.namePlaceholder)}
                className={`${inputBase} ${field("name")}`}
              />
              {err.name && (
                <p id="name-error" className="mt-1.5 text-xs text-red-500">
                  {err.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                <T v={ui.email} />
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
                defaultValue={state.values?.email}
                aria-invalid={!!err.email}
                aria-describedby={err.email ? "email-error" : undefined}
                placeholder="jane@company.com"
                className={`${inputBase} ${field("email")}`}
              />
              {err.email && (
                <p id="email-error" className="mt-1.5 text-xs text-red-500">
                  {err.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
              <T v={ui.message} />
            </label>
            <textarea
              id="message"
              name="message"
              required
              minLength={10}
              maxLength={5000}
              rows={6}
              defaultValue={state.values?.message}
              aria-invalid={!!err.message}
              aria-describedby={err.message ? "message-error" : undefined}
              placeholder={t(ui.messagePlaceholder)}
              className={`${inputBase} ${field("message")} resize-y`}
            />
            {err.message && (
              <p id="message-error" className="mt-1.5 text-xs text-red-500">
                {err.message}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div id="contact-status" role="status" aria-live="polite" className="text-sm">
              {state.status === "success" && (
                <p className="flex items-start gap-2 text-success">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden /> {state.message}
                </p>
              )}
              {state.status === "error" && (
                <p className="flex items-start gap-2 text-red-500">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {state.message}
                </p>
              )}
              {state.status === "fallback" && (
                <p className="flex items-start gap-2 text-fg-muted">
                  <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {state.message}
                </p>
              )}
            </div>
            {/* React Bits StarBorder: black pill with a white star running its edge, revealed on hover */}
            <StarBorder
              type="submit"
              disabled={pending}
              theme="dark"
              hover="reveal"
              radius={999}
              color="#ffffff"
              glow={0.8}
              backgroundColor="#212121"
              textColor="#ffffff"
              borderColor="rgba(224,224,224,0.2)"
              className="h-11 shrink-0 px-6 text-sm font-semibold"
            >
              {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
              <T v={pending ? ui.sending : ui.send} />
            </StarBorder>
          </div>
        </form>
      </AnimatedContent>
    </section>
  );
}
