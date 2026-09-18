import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Button, Field, Input } from "@/components/app-parts";
import { CrewFace } from "@/components/crew-face";
import {
  ArrowUpIcon,
  ChevronIcon,
  FolderIcon,
  LoaderIcon,
  MicIcon,
  PaperclipIcon,
  PencilIcon,
  TerminalIcon,
} from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { crew, crewById } from "@/lib/crew";
import { copy } from "@/lib/copy";
import logo from "@/assets/brand/logo.png";

// Three numbered moves, laid out two up and one wide. Each card is the
// heading and one sentence, then one window from the app that shows the
// move: the editor you fill in, the composer with the crew beside it, the
// reply that comes back. One picture per step, clipped by the card's edge.

// The editor's colour swatches, in the app's own palette.
const swatches = [
  "#f59e0b",
  "#10b981",
  "#0ea5e9",
  "#8b5cf6",
  "#f43f5e",
  "#84cc16",
  "#06b6d4",
  "#f97316",
];

/** A crop of an app window: title bar, then whatever the step shows. */
function Window({
  title,
  children,
  className = "",
}: {
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[12px] border border-line bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-24px_rgb(0_0_0/0.25)] ${className}`}
    >
      <div className="flex h-8 items-center gap-2 border-b border-line px-3 text-[12px] text-ink">
        {title}
      </div>
      {children}
    </div>
  );
}

function AppTitle() {
  return (
    <>
      <Image
        src={logo}
        alt=""
        className="brightness-0"
        style={{ height: 13, width: "auto" }}
      />
      Open Room
    </>
  );
}

function NameDemo() {
  return (
    <Window
      title={
        <>
          <PencilIcon size={12} className="text-muted" />
          Edit agent
        </>
      }
    >
      <div className="grid gap-3.5 p-4">
        <Field label="Name">
          <Input>Terminal</Input>
        </Field>
        <Field
          label="Colour"
          hint="Identifies the agent in the sidebar and while it is listening."
        >
          <span className="flex items-center gap-2 py-0.5">
            {swatches.map((c, i) => (
              <i
                key={c}
                className={`h-[18px] w-[18px] rounded-full ${i === 1 ? "ring-2 ring-ink ring-offset-2 ring-offset-card" : ""}`}
                style={{ background: c }}
              />
            ))}
          </span>
        </Field>
        <Field label="Workspace folder">
          <span className="flex gap-2">
            <Input mono className="flex-1">
              C:\work\infra
            </Input>
            <Button>
              <FolderIcon size={13} />
              Browse
            </Button>
          </span>
        </Field>
      </div>
      <span className="sr-only">
        Terminal set up with a colour, a voice and a folder
      </span>
    </Window>
  );
}

function SayDemo() {
  const block = crewById.block;
  return (
    <Window title={<AppTitle />}>
      <div className="grid h-[220px] grid-cols-[48px_1fr] sm:h-[260px] sm:grid-cols-[132px_1fr]">
        <aside className="border-r border-line p-1.5">
          <ul className="grid gap-0.5">
            {crew.map((m) => {
              const on = m.id === "block";
              return (
                <li
                  key={m.id}
                  className={`grid h-[34px] grid-cols-[22px_1fr_auto] items-center gap-2.5 rounded-lg px-1.5 text-[13px] sm:px-2 ${on ? "bg-line-soft text-ink" : "text-ink-2"}`}
                >
                  <CrewFace id={m.id} size={22} className="pixel" />
                  <span className="hidden sm:inline">{m.name}</span>
                  {on ? (
                    <LoaderIcon
                      size={12}
                      className="hidden animate-spin text-muted motion-reduce:animate-none sm:block"
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        </aside>
        <section className="flex min-h-0 flex-col">
          <header className="flex items-center gap-2.5 border-b border-line px-3 py-2">
            <i
              className="h-[8px] w-[8px] rounded-full"
              style={{ background: block.color }}
            />
            <div className="min-w-0 flex-1 leading-tight">
              <div className="flex items-center gap-2 text-[12.5px]">
                <b className="font-medium">{block.name}</b>
                <span className="truncate text-ink-2">New conversation</span>
                <ChevronIcon size={11} className="shrink-0 text-muted" />
              </div>
              <div className="mt-0.5 text-[11px] text-muted">Listening</div>
            </div>
          </header>
          <div className="flex flex-1 items-center justify-center px-4 text-center text-[12px] text-muted">
            Nothing yet. Ask Block to do something.
          </div>
          <div className="mx-2.5 mb-9 flex h-10 items-center gap-2.5 rounded-[10px] border border-line bg-card px-3 text-[13px] text-ink">
            <PaperclipIcon size={14} className="hidden text-muted sm:block" />
            <span className="flex-1 truncate">
              <span
                className="whitespace-nowrap font-medium"
                style={{ color: block.color }}
              >
                hey Block,
              </span>{" "}
              check the build
              <span className="crew-cursor ml-px inline-block h-[1em] w-[2px] translate-y-[2px] bg-ink" />
            </span>
            <MicIcon size={15} className="text-bit" />
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-white">
              <ArrowUpIcon size={13} />
            </span>
          </div>
        </section>
      </div>
    </Window>
  );
}

function BackDemo() {
  const terminal = crewById.terminal;
  return (
    <div className="relative h-full">
      <Window title={<AppTitle />} className="h-full">
        <header className="flex items-center gap-2.5 border-b border-line px-3.5 py-2 md:pr-10">
          <i
            className="h-[8px] w-[8px] rounded-full"
            style={{ background: terminal.color }}
          />
          <div className="min-w-0 flex-1 leading-tight">
            <div className="flex items-center gap-2 text-[12.5px]">
              <b className="font-medium">{terminal.name}</b>
              <span className="truncate text-ink-2">Tidy the CI config</span>
              <ChevronIcon size={11} className="shrink-0 text-muted" />
            </div>
            <div className="mt-0.5 text-[11px] text-muted">
              Ready · 2 turns · $0.0186
            </div>
          </div>
        </header>
        <div className="flex flex-col gap-2.5 px-3.5 pb-14 pt-3 md:pr-10">
          <p className="max-w-[85%] self-end rounded-xl bg-line-soft px-3 py-2 text-[13px] leading-[1.45] text-ink">
            <span
              className="whitespace-nowrap font-medium"
              style={{ color: terminal.color }}
            >
              hey Terminal,
            </span>{" "}
            tidy the CI config
          </p>
          <p className="text-[13px] leading-[1.5] text-ink">
            Two files changed in{" "}
            <span className="font-mono text-[12px]">ci/</span>. Want the diff?
            <span
              className="voice-meter is-playing ml-2 inline-flex h-[10px] items-center gap-[2px] align-middle"
              aria-hidden="true"
            >
              {[0, 1, 2, 3].map((n) => (
                <i
                  key={n}
                  className="block h-[6px] w-[2px] rounded-sm"
                  style={
                    { background: terminal.color, "--n": n } as CSSProperties
                  }
                />
              ))}
            </span>
          </p>
          <div className="flex h-8 items-center gap-2 rounded-md border border-line px-2.5 text-[12px] text-muted">
            <TerminalIcon size={13} />
            Turn complete · 2 turns · $0.0186
          </div>
        </div>
      </Window>
      {/* The native notification, over the window's corner like the OS puts it. */}
      <div
        className="absolute bottom-4 right-0 w-[264px] rounded-[10px] border border-line bg-card p-3 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_14px_32px_-16px_rgb(0_0_0/0.3)] sm:right-2 md:right-12"
        role="img"
        aria-label="Notification from Terminal: Two files changed in ci/. Want the diff?"
      >
        <div className="flex items-center gap-1.5 text-[11px] text-muted">
          <Image
            src={logo}
            alt=""
            className="brightness-0"
            style={{ height: 11, width: "auto" }}
          />
          Open Room
        </div>
        <p className="mt-1.5 text-[12.5px] font-medium leading-tight text-ink">
          {terminal.name}
        </p>
        <p className="mt-0.5 text-[12px] leading-[1.4] text-ink-2">
          Two files changed in ci/. Want the diff?
        </p>
      </div>
    </div>
  );
}

const demos = { name: NameDemo, say: SayDemo, back: BackDemo } as const;

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-[1120px] px-6 pt-32 md:pt-40">
      <Reveal>
        <h2 className="max-w-[21ch] text-[34px] font-medium leading-[1.08] tracking-[-0.03em] md:text-[44px]">
          {copy.how.title}
        </h2>
        <p className="mt-4 max-w-[40ch] text-[17px] leading-[1.5] text-muted">
          {copy.how.lead}
        </p>
      </Reveal>
      <ol className="mt-12 grid gap-4 md:mt-14 md:grid-cols-2">
        {copy.how.steps.map((step, i) => {
          const Demo = demos[step.id];
          const wide = i === copy.how.steps.length - 1;
          return (
            <Reveal
              as="li"
              key={step.id}
              delay={i * 90}
              className={`flex flex-col overflow-hidden rounded-[18px] border border-line bg-card ${wide ? "md:col-span-2 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]" : ""}`}
            >
              <div
                className={`p-6 md:p-7 ${wide ? "md:flex md:flex-col md:justify-center md:pr-4" : ""}`}
              >
                <h3 className="flex items-center gap-3 text-[20px] font-medium tracking-[-0.01em]">
                  <span
                    aria-hidden="true"
                    className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line font-mono text-[12px] text-ink-2"
                  >
                    {i + 1}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.55] text-ink-2">
                  {step.body}
                </p>
                <p className="mt-3 text-[13px] text-muted">{step.source}</p>
              </div>
              {/* The stage: a shaded inset the window sits in, cut off by
                  the card so it reads as a crop rather than a whole. */}
              <div
                className={`relative mt-auto overflow-hidden border-t border-line bg-line-soft ${wide ? "h-[300px] md:h-auto md:min-h-[320px] md:border-l md:border-t-0" : "h-[260px] md:h-[280px]"}`}
              >
                <div
                  className={`absolute inset-x-5 top-5 bottom-0 sm:inset-x-6 ${wide ? "md:inset-x-auto md:left-8 md:right-[-24px] md:top-8" : ""}`}
                >
                  <Demo />
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
