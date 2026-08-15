"use client";

import { useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  CreditCard,
  Globe2,
  Menu,
  MoveUpRight,
  Sparkles,
  Wallet,
  X,
} from "lucide-react";

const features = [
  {
    icon: CreditCard,
    title: "Collect payments",
    text: "Accept cards, bank transfers and payment links with one simple checkout.",
  },
  {
    icon: Wallet,
    title: "Move money",
    text: "Send and receive funds quickly with transparent fees and clear settlement status.",
  },
  {
    icon: BarChart3,
    title: "Know your numbers",
    text: "Track revenue, transactions and customer activity from one clean dashboard.",
  },
];

const faqs = [
  [
    "What is FlowPay?",
    "FlowPay is a modern payments platform concept for businesses that want a simpler way to collect, manage and move money.",
  ],
  [
    "Can I accept international payments?",
    "The UI is designed for global payments. Connect your preferred payment processor or banking rails to enable production transactions.",
  ],
  [
    "Are there setup fees?",
    "The demo pricing below is illustrative. Replace it with your actual processing and platform fees before launch.",
  ],
  [
    "Can I connect my own backend?",
    "Yes. The frontend is component-based and ready to connect to APIs, authentication, databases and payment providers.",
  ],
];

export default function Site() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="container flex h-20 items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-2 text-xl font-black tracking-tight"
          >
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#635bff] text-white">
              F
            </span>
            FlowPay
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a
              href="#products"
              className="text-sm font-semibold text-slate-600 hover:text-slate-950"
            >
              Products
            </a>

            <a
              href="#business"
              className="text-sm font-semibold text-slate-600 hover:text-slate-950"
            >
              Business
            </a>

            <a
              href="#pricing"
              className="text-sm font-semibold text-slate-600 hover:text-slate-950"
            >
              Pricing
            </a>

            <a
              href="#faq"
              className="text-sm font-semibold text-slate-600 hover:text-slate-950"
            >
              FAQ
            </a>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button className="rounded-full px-4 py-2 text-sm font-bold text-slate-700">
              Log in
            </button>

            <button className="rounded-full bg-slate-950 px-5 py-2.5 text-sm font-bold text-white hover:bg-slate-800">
              Get started
            </button>
          </div>

          <button
            onClick={() => setMenu(!menu)}
            className="md:hidden"
            aria-label="Toggle menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>

        {menu && (
          <div className="border-t border-slate-100 bg-white px-5 py-5 md:hidden">
            <div className="container flex flex-col gap-5 text-sm font-bold">
              <a onClick={() => setMenu(false)} href="#products">
                Products
              </a>

              <a onClick={() => setMenu(false)} href="#business">
                Business
              </a>

              <a onClick={() => setMenu(false)} href="#pricing">
                Pricing
              </a>

              <a onClick={() => setMenu(false)} href="#faq">
                FAQ
              </a>

              <button className="rounded-full bg-slate-950 py-3 text-white">
                Get started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="grid-bg relative overflow-hidden py-20 md:py-28">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-300/30 blur-3xl" />

        <div className="container relative text-center">
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-bold text-violet-700 shadow-sm">
            <Sparkles size={14} />
            Payments, simplified
          </div>

          <h1 className="mx-auto max-w-4xl text-5xl font-black leading-[1.02] tracking-[-0.05em] md:text-7xl">
            Money moves better when your{" "}
            <span className="gradient-text">
              payments just work.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-500 md:text-xl">
            A beautiful, flexible payment experience for modern businesses.
            Collect, manage and move money without the complexity.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <button className="group rounded-full bg-[#635bff] px-7 py-4 font-bold text-white shadow-lg shadow-violet-200 hover:bg-[#5147e8]">
              Start building
              <ArrowRight
                className="ml-2 inline transition-transform group-hover:translate-x-1"
                size={18}
              />
            </button>

            <button className="rounded-full border border-slate-200 bg-white px-7 py-4 font-bold text-slate-800 hover:border-slate-300">
              See how it works
            </button>
          </div>

          {/* DASHBOARD PREVIEW */}
          <div className="mx-auto mt-16 max-w-5xl rounded-[28px] border border-slate-200 bg-white p-3 shadow-soft">
            <div className="rounded-[22px] bg-slate-950 p-5 text-left md:p-8">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    Total balance
                  </p>

                  <p className="mt-1 text-3xl font-black text-white">
                    $48,295.80
                  </p>
                </div>

                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-300">
                  +18.4%
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {[
                  ["Today", "$8,420.00", "+12.6%"],
                  ["This month", "$31,920.40", "+8.2%"],
                  ["Transactions", "1,284", "+24.8%"],
                ].map(([a, b, c]) => (
                  <div
                    key={a}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <p className="text-xs text-slate-400">{a}</p>

                    <p className="mt-2 text-xl font-bold text-white">
                      {b}
                    </p>

                    <p className="mt-2 text-xs font-bold text-emerald-300">
                      {c}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-4 h-40 rounded-2xl border border-white/10 bg-gradient-to-t from-violet-500/10 to-transparent p-5">
                <div className="flex h-full items-end gap-2">
                  {[32, 48, 42, 62, 58, 75, 68, 88, 72, 96, 82, 100].map(
                    (h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-violet-400/70"
                        style={{ height: `${h}%` }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-24">
        <div className="container">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[.18em] text-violet-600">
              Everything in one place
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Built around the way your business actually works.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-500">
              Simple interfaces on the surface. Powerful infrastructure
              underneath.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group rounded-3xl border border-slate-200 p-7 transition hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-50 text-violet-600">
                  <Icon size={23} />
                </div>

                <h3 className="mt-7 text-xl font-black">
                  {title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {text}
                </p>

                <a
                  href="#business"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold"
                >
                  Explore
                  <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS */}
      <section id="business" className="bg-slate-50 py-24">
        <div className="container grid items-center gap-14 lg:grid-cols-2">
          <div>
            <p className="text-sm font-black uppercase tracking-[.18em] text-violet-600">
              For ambitious teams
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              Your money story, beautifully organized.
            </h2>

            <p className="mt-5 text-lg leading-8 text-slate-500">
              See what is happening across your business in real time.
              Replace scattered spreadsheets with a single source of truth.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Real-time transaction visibility",
                "Automated payment reconciliation",
                "Role-based team access",
                "Export-ready reporting",
              ].map((x) => (
                <div
                  key={x}
                  className="flex items-center gap-3 font-bold"
                >
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check size={14} />
                  </span>

                  {x}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[30px] border border-slate-200 bg-white p-4 shadow-soft">
            <div className="rounded-[22px] bg-slate-50 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-400">
                    Recent activity
                  </p>

                  <p className="mt-1 text-2xl font-black">
                    $12,480.00
                  </p>
                </div>

                <div className="rounded-xl bg-white p-3 shadow-sm">
                  <BarChart3 size={20} />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  ["Acme Inc.", "+$2,480.00", "Paid"],
                  ["Northstar", "+$1,240.00", "Paid"],
                  ["Bloom Studio", "+$780.00", "Pending"],
                  ["Vertex Labs", "+$4,920.00", "Paid"],
                ].map(([name, amount, status]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between rounded-2xl bg-white p-4"
                  >
                    <div>
                      <p className="font-bold">{name}</p>
                      <p className="text-xs text-slate-400">
                        Payment received
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-black">{amount}</p>

                      <p
                        className={`text-xs font-bold ${
                          status === "Paid"
                            ? "text-emerald-600"
                            : "text-amber-600"
                        }`}
                      >
                        {status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24">
        <div className="container text-center">
          <p className="text-sm font-black uppercase tracking-[.18em] text-violet-600">
            Pricing
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
            Start simple. Scale when you need to.
          </h2>

          <div className="mx-auto mt-12 grid max-w-4xl gap-5 text-left md:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 p-8">
              <p className="font-black">Starter</p>

              <p className="mt-3 text-4xl font-black">
                $0
                <span className="text-base text-slate-400">
                  /mo
                </span>
              </p>

              <p className="mt-3 text-slate-500">
                For teams getting their first payments flowing.
              </p>

              <button className="mt-7 w-full rounded-full border border-slate-200 py-3 font-bold">
                Get started
              </button>

              <ul className="mt-7 space-y-3 text-sm text-slate-600">
                {[
                  "Payment links",
                  "Basic dashboard",
                  "Transaction history",
                  "Email support",
                ].map((x) => (
                  <li key={x}>
                    <Check
                      className="mr-2 inline text-emerald-500"
                      size={16}
                    />
                    {x}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-violet-500 bg-violet-50/40 p-8">
              <div className="flex justify-between">
                <p className="font-black">Growth</p>

                <span className="rounded-full bg-violet-600 px-3 py-1 text-xs font-bold text-white">
                  Popular
                </span>
              </div>

              <p className="mt-3 text-4xl font-black">
                $49
                <span className="text-base text-slate-400">
                  /mo
                </span>
              </p>

              <p className="mt-3 text-slate-500">
                For growing businesses that need more control.
              </p>

              <button className="mt-7 w-full rounded-full bg-slate-950 py-3 font-bold text-white">
                Start growing
              </button>

              <ul className="mt-7 space-y-3 text-sm text-slate-700">
                {[
                  "Everything in Starter",
                  "Advanced analytics",
                  "Team permissions",
                  "Priority support",
                ].map((x) => (
                  <li key={x}>
                    <Check
                      className="mr-2 inline text-emerald-500"
                      size={16}
                    />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="container text-center">
          <Globe2
            className="mx-auto text-violet-300"
            size={30}
          />

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black tracking-tight md:text-6xl">
            Build the payment experience your customers deserve.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-400">
            Launch faster with a clean foundation you can connect to
            your own payment rails and business logic.
          </p>

          <button className="mt-8 rounded-full bg-white px-7 py-4 font-black text-slate-950">
            Create your account
            <MoveUpRight className="ml-2 inline" size={17} />
          </button>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <div className="container max-w-3xl">
          <div className="text-center">
            <p className="text-sm font-black uppercase tracking-[.18em] text-violet-600">
              FAQ
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight">
              Questions, answered.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
            {faqs.map(([q, a], i) => (
              <div key={q} className="py-6">
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === i ? null : i)
                  }
                  className="flex w-full items-center justify-between text-left font-black"
                >
                  {q}

                  <ChevronDown
                    className={`transition ${
                      openFaq === i ? "rotate-180" : ""
                    }`}
                    size={19}
                  />
                </button>

                {openFaq === i && (
                  <p className="mt-4 max-w-2xl leading-7 text-slate-500">
                    {a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 py-10">
        <div className="container flex flex-col justify-between gap-5 md:flex-row">
          <div>
            <div className="flex items-center gap-2 font-black">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#635bff] text-white">
                F
              </span>
              FlowPay
            </div>

            <p className="mt-3 text-sm text-slate-400">
              Payments made beautifully simple.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-semibold text-slate-500">
            <a href="#products">Products</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
