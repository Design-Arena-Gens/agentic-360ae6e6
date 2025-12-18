export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-zinc-50 to-white text-zinc-900">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.18),transparent_60%)]" />
      <header className="sticky top-0 z-20 border-b border-zinc-200/60 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600/10 text-indigo-600">
              AD
            </span>
            Aurora Digital Studio
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-600 md:flex">
            <a href="#services" className="transition hover:text-zinc-950">
              Services
            </a>
            <a href="#process" className="transition hover:text-zinc-950">
              Process
            </a>
            <a href="#work" className="transition hover:text-zinc-950">
              Work
            </a>
            <a href="#contact" className="transition hover:text-zinc-950">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="hidden rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-500 md:inline-flex"
          >
            Book a strategy call
          </a>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-12 sm:pt-20">
        <section className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="flex flex-col gap-8">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Digital-first agency
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
              Crafting conversion-ready digital experiences for modern brands.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-zinc-600">
              We blend strategy, design, and automation to transform your online
              presence into a growth engine. From high-performing websites to
              seamless customer journeys, our team builds the digital foundation
              that scales with you.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Start a project
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-900/10 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:border-zinc-900/20"
              >
                View recent wins
              </a>
            </div>
            <dl className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  label: "Return on ad spend gained",
                  value: "4.6x",
                },
                {
                  label: "Projects launched",
                  value: "128",
                },
                {
                  label: "Customer satisfaction",
                  value: "98%",
                },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/60 bg-white/80 p-6 shadow-sm shadow-indigo-200/20 backdrop-blur">
                  <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                    {item.label}
                  </dt>
                  <dd className="mt-3 text-3xl font-semibold text-zinc-950">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-3xl bg-indigo-100 blur-3xl" />
            <div className="relative flex h-full flex-col justify-between rounded-3xl border border-white/60 bg-white/80 p-8 shadow-xl shadow-indigo-200/30 backdrop-blur">
              <div className="flex flex-col gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
                  Featured Capability
                </span>
                <h2 className="text-2xl font-semibold text-zinc-950">
                  Signature Launch Blueprint
                </h2>
                <p className="text-sm text-zinc-600">
                  A 6-week sprint that delivers a conversion-focused website,
                  brand messaging playbook, and automated lead nurture sequence.
                </p>
              </div>
              <ul className="mt-8 space-y-4 text-sm text-zinc-600">
                {[
                  "Positioning workshop with stakeholder interviews",
                  "UI refresh with responsive component system",
                  "CRM integration and tailored automation flows",
                  "Data-backed launch roadmap with KPI dashboard",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 flex-none rounded-full bg-indigo-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-500"
              >
                Book a blueprint session
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section id="services" className="space-y-12">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              What we deliver
            </p>
            <h2 className="text-3xl font-semibold text-zinc-950 sm:text-4xl">
              Integrated services built to accelerate digital growth.
            </h2>
            <p className="max-w-2xl text-base text-zinc-600">
              Every engagement is tailored to your business model, KPIs, and
              customer journey—ensuring every touchpoint works together to drive
              measurable outcomes.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Conversion Websites",
                description:
                  "Design systems, component libraries, and launch-ready sites built with Next.js and optimized for performance, SEO, and conversion.",
                tags: ["UX/UI", "Next.js", "Optimization"],
              },
              {
                title: "Brand Messaging",
                description:
                  "Positioning frameworks, messaging architecture, and creative direction to align teams and resonate with your ideal customers.",
                tags: ["Positioning", "Copywriting", "Strategy"],
              },
              {
                title: "Growth Automation",
                description:
                  "Integrations, workflows, and dashboards that connect marketing, sales, and success teams with clarity and real-time insights.",
                tags: ["CRM", "Automation", "Analytics"],
              },
              {
                title: "Product Launch Support",
                description:
                  "Go-to-market strategy, landing page experiments, and retention loops to accelerate adoption from beta to scale.",
                tags: ["GTM", "Lifecycle", "Experimentation"],
              },
              {
                title: "Content Systems",
                description:
                  "Editorial ops, content pillars, and repurposing playbooks that keep your pipeline full without burning out the team.",
                tags: ["Content Ops", "SEO", "Social"],
              },
              {
                title: "Fractional Partnership",
                description:
                  "Embedded specialists collaborating with your in-house team to ship faster, smarter, and with measurable ROI.",
                tags: ["Embedded", "Strategy", "Reporting"],
              },
            ].map((service) => (
              <div
                key={service.title}
                className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm shadow-indigo-100/30 backdrop-blur transition hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-200/40"
              >
                <h3 className="text-xl font-semibold text-zinc-950">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-600">{service.description}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="process"
          className="grid gap-10 rounded-3xl border border-indigo-100 bg-indigo-50/60 p-10 lg:grid-cols-[1.3fr_1fr]"
        >
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              How we work
            </p>
            <h2 className="text-3xl font-semibold text-zinc-950 sm:text-4xl">
              A transparent, collaborative process designed for momentum.
            </h2>
            <p className="text-base text-zinc-600">
              We build with you, not for you. Expect weekly check-ins, clear
              deliverables, and shared dashboards that keep every stakeholder in
              the loop.
            </p>
            <dl className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  step: "01",
                  title: "Strategy Alignment",
                  description:
                    "Voice of customer research, analytics review, and KPI design to build a single source of truth.",
                },
                {
                  step: "02",
                  title: "Design & Build",
                  description:
                    "UX flows, design sprints, and development builds running in parallel for rapid iteration.",
                },
                {
                  step: "03",
                  title: "Launch & Optimize",
                  description:
                    "QA, performance tuning, and experimentation roadmap to refine and scale post-launch.",
                },
                {
                  step: "04",
                  title: "Enable & Support",
                  description:
                    "Playbooks, training, and retained support to ensure your team can run with confidence.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-3 rounded-2xl border border-white/60 bg-white/80 p-5 shadow-sm shadow-indigo-200/30"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-500">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-zinc-950">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600">{item.description}</p>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/60 bg-white/80 p-8 shadow-lg shadow-indigo-200/40">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                Client results
              </p>
              <h3 className="text-2xl font-semibold text-zinc-950">
                “Aurora helped us triple qualified pipeline in 90 days.”
              </h3>
              <p className="text-sm text-zinc-600">
                We partnered with SaaS scheduling platform Atlas to realign
                their product positioning and redesign their marketing site.
                After four weeks, demo bookings increased by 212% and churn
                dropped 18%.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-950">
                Maya Donovan
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
                VP Growth, Atlas Platform
              </p>
            </div>
          </div>
        </section>

        <section id="work" className="space-y-12">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Featured collaborations
            </p>
            <h2 className="text-3xl font-semibold text-zinc-950 sm:text-4xl">
              Selected work from our recent partners.
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                client: "Nova Analytics",
                summary:
                  "Relaunched marketing site with interactive product storytelling, increasing trial signups by 168%.",
                stats: "168% ↑",
              },
              {
                client: "Beacon Commerce",
                summary:
                  "Designed modular content system powering global growth campaigns across 12 regions.",
                stats: "12 regions",
              },
              {
                client: "Shift Labs",
                summary:
                  "Built investor-ready pitch experience and automated onboarding to scale new partnerships.",
                stats: "3x faster onboarding",
              },
            ].map((project) => (
              <article
                key={project.client}
                className="flex flex-col gap-6 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-sm shadow-indigo-100/30 backdrop-blur transition hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-200/40"
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-semibold text-zinc-950">
                    {project.client}
                  </h3>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-600">
                    {project.stats}
                  </span>
                </div>
                <p className="text-sm text-zinc-600">{project.summary}</p>
                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-indigo-600 transition hover:text-indigo-500"
                >
                  Explore engagement
                  <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-10 rounded-3xl border border-zinc-200/60 bg-white/80 p-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
              Voices from partners
            </p>
            <h2 className="text-3xl font-semibold text-zinc-950 sm:text-4xl">
              What leaders say about collaborating with Aurora.
            </h2>
            <p className="text-base text-zinc-600">
              We act as an extension of your team—ship-ready, data-driven, and
              accountable from day one.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                quote:
                  "The thought partnership is unmatched. We finally have a marketing engine we trust.",
                name: "Jared Hill",
                role: "CEO, Align HR",
              },
              {
                quote:
                  "They translated complex product value into a narrative that actually converts.",
                name: "Priya Natarajan",
                role: "Head of Marketing, Circuit AI",
              },
              {
                quote:
                  "Their onboarding templates became our internal playbook. Team adoption was instant.",
                name: "Sofia Reyes",
                role: "Director of Ops, Lumen Health",
              },
              {
                quote:
                  "The Aurora crew is the rare blend of strategic and hands-on—exactly what we needed.",
                name: "Miles Chen",
                role: "Founder, Horizon Labs",
              },
            ].map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="flex flex-col gap-4 rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm shadow-indigo-100/30"
              >
                <p className="text-sm text-zinc-600">&ldquo;{testimonial.quote}&rdquo;</p>
                <div className="flex flex-col text-sm font-semibold text-zinc-950">
                  {testimonial.name}
                  <span className="text-xs font-normal uppercase tracking-[0.2em] text-zinc-500">
                    {testimonial.role}
                  </span>
                </div>
              </blockquote>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="rounded-3xl border border-indigo-200/80 bg-indigo-600 px-10 py-14 text-white shadow-xl shadow-indigo-300/40"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-200">
                Let&apos;s build together
              </p>
              <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
                Ready to ship your next milestone in half the time?
              </h2>
              <p className="text-base text-indigo-100">
                Share your goals and we&apos;ll craft a roadmap, timeline, and
                investment overview within 48 hours.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@auroradigital.studio"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
              >
                hello@auroradigital.studio
              </a>
              <a
                href="https://cal.com"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
              >
                Book a strategy call
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-200/70 bg-white/80">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 text-sm text-zinc-500">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600/10 text-indigo-600">
              AD
            </span>
            © {new Date().getFullYear()} Aurora Digital Studio. All rights
            reserved.
          </div>
          <div className="flex gap-6 text-sm text-zinc-500">
            <a href="mailto:hello@auroradigital.studio" className="transition hover:text-zinc-950">
              hello@auroradigital.studio
            </a>
            <a href="https://www.linkedin.com" className="transition hover:text-zinc-950">
              LinkedIn
            </a>
            <a href="https://www.behance.net" className="transition hover:text-zinc-950">
              Behance
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
