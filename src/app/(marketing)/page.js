
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[680px] items-center overflow-hidden bg-slate-950 px-6 py-24 text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-indigo-200">
              Introducing XenLoop
            </span>

            <h1 className="mt-8 max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              A fresh perspective on your digital experience.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
              Discover a more thoughtful, connected and streamlined way to
              move forward. Welcome to a new experience with XenLoop.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="rounded-xl bg-indigo-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Get started →
              </Link>

              <Link
                href="/login"
                className="rounded-xl border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Sign in
              </Link>
            </div>

            <p className="mt-8 text-sm text-slate-500">
              Simple by design. Thoughtful by nature.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 font-bold">
                    X
                  </div>
                  <div>
                    <p className="font-semibold">XenLoop</p>
                    <p className="text-xs text-slate-400">A new perspective</p>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  Welcome
                </span>
              </div>

              <div className="py-12">
                <p className="text-sm text-slate-400">A better experience</p>
                <h2 className="mt-3 text-3xl font-semibold leading-snug">
                  Make room for
                  <span className="block text-indigo-300">what matters.</span>
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
                  A clean, focused space designed around clarity and simplicity.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="mb-5 h-2 w-10 rounded-full bg-indigo-400" />
                  <p className="text-sm font-medium">Thoughtful design</p>
                  <p className="mt-1 text-xs text-slate-500">Made with clarity</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="mb-5 h-2 w-10 rounded-full bg-violet-400" />
                  <p className="text-sm font-medium">Simple experience</p>
                  <p className="mt-1 text-xs text-slate-500">Focused on you</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-4 -z-10 h-full w-full rounded-3xl border border-indigo-400/20" />
          </div>
        </div>
      </section>

      <section id="about" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
            About XenLoop
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Designed with intention. Built around simplicity.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-500">
            XenLoop brings a clean and considered digital experience to life,
            with an emphasis on thoughtful design and effortless interaction.
          </p>
        </div>
      </section>

      <section id="features" className="bg-slate-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
              The experience
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Less complexity. More clarity.
            </h2>
            <p className="mt-5 leading-7 text-slate-500">
              A considered foundation for a modern digital experience.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Clarity",
                description:
                  "A clean visual language that keeps the experience clear and easy to navigate.",
              },
              {
                number: "02",
                title: "Simplicity",
                description:
                  "Thoughtful interactions and a focused interface without unnecessary complexity.",
              },
              {
                number: "03",
                title: "Consistency",
                description:
                  "A cohesive experience across screens, layouts and devices.",
              },
            ].map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50"
              >
                <span className="text-sm font-bold text-indigo-600">
                  {item.number}
                </span>
                <h3 className="mt-6 text-xl font-bold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-6 py-24">
        <div className="mx-auto max-w-4xl rounded-3xl bg-slate-950 px-8 py-16 text-center text-white sm:px-16">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Your next experience starts here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
            Take the first step and explore XenLoop.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex rounded-xl bg-indigo-600 px-7 py-4 text-sm font-semibold transition hover:bg-indigo-500"
          >
            Get started →
          </Link>
        </div>
      </section>
    </>
  );
}
