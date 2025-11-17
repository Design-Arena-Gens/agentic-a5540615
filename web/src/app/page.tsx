import AnimatedHello from "@/components/AnimatedHello";
import TimeGreeting from "@/components/TimeGreeting";

const highlights = [
  {
    title: "Global greetings",
    description: "Explore how people spark conversations in every corner of the world.",
    accent: "from-fuchsia-500 via-violet-400 to-sky-400",
  },
  {
    title: "Moments that matter",
    description: "Capture the perfect hello—whether it is morning motivation or midnight inspiration.",
    accent: "from-amber-400 via-orange-500 to-rose-500",
  },
  {
    title: "Share the vibe",
    description: "Save your favourite salutations and send them with a single tap.",
    accent: "from-emerald-400 via-cyan-400 to-blue-500",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-zinc-950 via-indigo-950 to-black">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -top-32 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-500/40 blur-[140px]" />
        <div className="absolute bottom-0 right-12 h-80 w-80 rounded-full bg-sky-500/30 blur-[160px]" />
        <div className="absolute bottom-12 left-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-[120px]" />
      </div>
      <main className="relative mx-auto flex min-h-screen max-w-5xl flex-col gap-24 px-6 py-24 sm:px-12">
        <section className="flex flex-col gap-8 text-balance">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-sm font-medium tracking-wide text-white/80 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Live greeting stream
          </span>
          <div className="flex flex-col gap-6">
            <TimeGreeting />
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
              A friendly corner of the web where every hello is worth celebrating.
            </h1>
            <p className="max-w-2xl text-lg text-white/70 md:text-xl">
              Discover new ways to start a conversation, build warmth into your intros, and keep the vibe going—whether you&apos;re messaging a team, greeting a friend, or welcoming the world.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="#hello-lab"
              className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-base font-semibold text-zinc-900 transition hover:bg-lime-200"
            >
              Say hello now
              <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a
              href="https://vercel.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3 text-base font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              See how it&apos;s built
            </a>
          </div>
        </section>

        <section className="grid gap-8 md:grid-cols-[1.6fr_1fr]" id="hello-lab">
          <div className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Say hello around the world</h2>
            <p className="text-base text-white/70">
              Jump into a rotating gallery of greetings, discover cultural notes, and pick a favourite to use in your next message. The board updates every few seconds, so there&apos;s always a new hello waiting.
            </p>
            <AnimatedHello />
          </div>
          <div className="flex flex-col gap-6">
            {highlights.map((highlight) => (
              <article
                key={highlight.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/10"
              >
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${highlight.accent} opacity-0 transition group-hover:opacity-40`}
                />
                <h3 className="text-xl font-semibold text-white">{highlight.title}</h3>
                <p className="mt-3 text-sm text-white/70">{highlight.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-white/10 bg-white/5 p-8 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Pass the vibe forward</h2>
            <p className="text-base text-white/70">
              Compose a personal note, drop in a celebration, or ask a thoughtful question. Every hello creates a ripple, and this corner of the web helps you make it count.
            </p>
            <p className="text-sm text-white/50">
              Tip: save this page and come back for a new greeting whenever you need a quick boost of connection energy.
            </p>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-zinc-950/70 p-6 shadow-2xl shadow-purple-500/20">
              <p className="text-sm uppercase tracking-[0.25em] text-white/40">Quick note</p>
              <p className="mt-4 text-lg font-medium text-white">
                &ldquo;The smallest hello can unlock the biggest conversations. Don&apos;t wait—share yours.&rdquo;
              </p>
              <div className="mt-6 flex items-center justify-between text-sm text-white/50">
                <span>Ready to send?</span>
                <button className="rounded-full bg-white/10 px-4 py-2 font-semibold text-white transition hover:bg-white/20">
                  Draft reply
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
