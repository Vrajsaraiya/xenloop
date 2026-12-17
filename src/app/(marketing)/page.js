
import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Subscription visibility",
    description:
      "Bring your software subscriptions into one organized view and understand where your recurring commitments stand.",
    icon: "◫",
  },
  {
    number: "02",
    title: "Spend awareness",
    description:
      "Get a clearer picture of recurring software expenses and make more informed spending decisions.",
    icon: "↗",
  },
  {
    number: "03",
    title: "Renewal monitoring",
    description:
      "Keep upcoming renewal dates visible so your team can prepare for important subscription decisions.",
    icon: "◷",
  },
  {
    number: "04",
    title: "Smarter oversight",
    description:
      "Build a more organized approach to managing the tools and services your team depends on.",
    icon: "⌘",
  },
];

const steps = [
  {
    number: "01",
    title: "Bring subscriptions together",
    description:
      "Create a centralized view of the software subscriptions your team uses.",
  },
  {
    number: "02",
    title: "Understand your spending",
    description:
      "Review recurring commitments and gain better visibility into subscription expenses.",
  },
  {
    number: "03",
    title: "Stay ahead of renewals",
    description:
      "Keep track of renewal dates and prepare for upcoming subscription decisions.",
  },
];

const subscriptions = [
  {
    name: "Figma",
    category: "Design",
    amount: "$24.00",
    renewal: "Dec 22, 2026",
    initials: "F",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Notion",
    category: "Productivity",
    amount: "$16.00",
    renewal: "Dec 25, 2026",
    initials: "N",
    color: "bg-slate-200 text-slate-800",
  },
  {
    name: "Slack",
    category: "Communication",
    amount: "$18.00",
    renewal: "Dec 28, 2026",
    initials: "S",
    color: "bg-rose-100 text-rose-700",
  },
];

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[570px]">
      <div className="absolute -inset-5 rounded-[2rem] bg-indigo-200/40 blur-3xl" />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-indigo-950/10">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-bold text-white">
              X
            </div>
            <span className="font-bold tracking-tight text-slate-900">
              XenLoop
            </span>
          </div>

          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            Dashboard preview
          </span>
        </div>

        <div className="space-y-5 p-5 sm:p-6">
          <div>
            <p className="text-xs font-medium text-slate-500">
              OVERVIEW
            </p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">
              Subscription overview
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              A sample view of your recurring commitments.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                Monthly spending
              </p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                $284
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Illustrative amount
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">
                Active subscriptions
              </p>
              <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
                08
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Sample count
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
              <p className="text-sm font-semibold text-slate-900">
                Upcoming renewals
              </p>
              <span className="text-xs text-indigo-600">
                Sample data
              </span>
            </div>

            {subscriptions.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 last:border-0"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${item.color}`}
                  >
                    {item.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {item.category}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-sm font-semibold text-slate-900">
                    {item.amount}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.renewal}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] text-slate-400">
            Illustrative dashboard · Not connected to live data
          </p>
        </div>
      </div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-slate-950">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-2 lg:gap-10 lg:px-10 lg:py-28">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-indigo-200">
              <span className="h-2 w-2 rounded-full bg-indigo-400" />
              A clearer way to manage SaaS spending
            </div>

            <h1 className="mt-7 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Take control of your{" "}
              <span className="text-indigo-400">
                subscriptions.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300 sm:text-lg">
              Bring your software subscriptions together, understand recurring
              expenses, and stay prepared for upcoming renewals with XenLoop.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-950/30 transition hover:-translate-y-0.5 hover:bg-indigo-400"
              >
                Get started
                <span aria-hidden="true">→</span>
              </Link>

              <a
                href="#features"
                className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Explore features
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-400">
              <span>Subscription visibility</span>
              <span className="h-1 w-1 rounded-full bg-slate-500" />
              <span>Spend awareness</span>
              <span className="h-1 w-1 rounded-full bg-slate-500" />
              <span>Renewal monitoring</span>
            </div>
          </div>

          <DashboardPreview />
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
              ABOUT XENLOOP
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              One place for your team&apos;s software subscriptions.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              As teams grow, keeping track of software subscriptions and
              recurring expenses can become increasingly difficult.
              XenLoop is designed to bring subscription information into
              one organized experience.
            </p>

            <p className="mt-4 leading-8 text-slate-600">
              From understanding recurring commitments to keeping renewal
              dates visible, XenLoop aims to make subscription oversight
              clearer and more organized.
            </p>
          </div>

          <div className="rounded-3xl border border-indigo-100 bg-indigo-50/70 p-7 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white">
              X
            </div>

            <h3 className="mt-7 text-2xl font-bold text-slate-950">
              Less scattered information.
              <br />
              More visibility.
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              A centralized approach to understanding the tools, expenses,
              and renewal commitments that matter to your organization.
            </p>

            <div className="mt-8 flex items-center gap-3 border-t border-indigo-200 pt-6">
              <div className="flex -space-x-2">
                {["bg-indigo-600", "bg-violet-500", "bg-blue-500"].map(
                  (color, index) => (
                    <div
                      key={index}
                      className={`h-9 w-9 rounded-full border-2 border-indigo-50 ${color}`}
                    />
                  )
                )}
              </div>
              <p className="text-xs font-medium text-slate-600">
                Built around team subscription visibility
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="scroll-mt-24 bg-slate-50 px-5 py-24 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="WHAT XENLOOP OFFERS"
            title="A clearer view of every subscription."
            description="Bring more structure to the way your team understands software subscriptions and recurring spending."
          />

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    {feature.icon}
                  </span>
                  <span className="text-xs font-semibold text-slate-300">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 px-5 py-24 sm:px-8 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="A more organized way to manage subscriptions."
            description="A simple approach to bringing subscription information and recurring commitments into focus."
          />

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <article key={step.number} className="relative">
                <p className="text-sm font-bold tracking-widest text-indigo-600">
                  STEP {step.number}
                </p>

                <div className="mt-5 h-px bg-slate-200" />

                <h3 className="mt-7 text-xl font-bold text-slate-950">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 sm:px-8 lg:px-10">
        <div
          id="contact"
          className="mx-auto max-w-7xl scroll-mt-24 overflow-hidden rounded-3xl bg-indigo-600 px-7 py-16 text-center sm:px-12"
        >
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-200">
            BRING YOUR SUBSCRIPTIONS INTO FOCUS
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Make subscription management more organized.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-indigo-100">
            Discover a more structured way to understand software
            subscriptions, recurring expenses, and renewal commitments.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 transition hover:-translate-y-0.5 hover:bg-indigo-50"
          >
            Get started
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}