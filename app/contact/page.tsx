import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import Reveal from "@/components/reveal";

export const metadata: Metadata = {
  title: "Contact — Nullen",
  description:
    "Get in touch with Nullen about API endpoints, bug reports, or ideas for new tools.",
};

const primaryButton =
  "inline-flex items-center justify-center border-[3px] border-ink bg-ink px-6 py-3 text-[0.9375rem] font-semibold leading-[1.2] text-paper transition-[translate,background-color] duration-[250ms] ease-[cubic-bezier(0.22,0.9,0.3,1)] hover:-translate-x-1 hover:-translate-y-1 hover:bg-[var(--button-hover)]";

const secondaryButton =
  "inline-flex items-center justify-center border-[3px] border-ink px-6 py-3 text-[0.9375rem] font-semibold leading-[1.2] text-ink transition-[translate,background-color] duration-[250ms] ease-[cubic-bezier(0.22,0.9,0.3,1)] hover:-translate-x-1 hover:-translate-y-1 hover:bg-sand";

export default function ContactPage() {
  return (
    <main className="text-soot">
      <section className="border-b-4 border-clay bg-night py-32 text-cream">
        <Container>
          <h1 className="animate-drop font-display text-[clamp(4rem,18vw,12rem)] leading-none text-cream motion-reduce:animate-none">
            Contact
          </h1>
          <p className="mt-12 max-w-[40rem] animate-drop-late border-l-[6px] border-clay pl-4 leading-[1.8] motion-reduce:animate-none">
            Found a bug, need a hand with an endpoint, or want to suggest a new
            one? Send a note — a real person reads every message.
          </p>
        </Container>
      </section>

      <section className="border-b-4 border-ink py-32">
        <Container>
          <Reveal preset="rise">
            <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
              <div>
                <span className="mb-6 inline-block bg-ink px-3 py-1 text-[0.9375rem] text-paper">
                  Email
                </span>
                <h2 className="mb-6 font-display text-[clamp(2.5rem,8vw,5rem)] leading-none">
                  Say hello
                </h2>
                <p className="max-w-[42rem] leading-[1.8]">
                  The fastest way to reach the project is a direct email. Bug
                  reports, endpoint questions, and ideas for new tools are all
                  welcome. Replies usually go out within a couple of days.
                </p>
                <a
                  href="mailto:hello@nullen.cc"
                  className="mt-10 inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-2 border-4 border-ink bg-paper px-6 py-5 transition-[translate,background-color,border-color] duration-[250ms] ease-[cubic-bezier(0.22,0.9,0.3,1)] hover:-translate-x-1.5 hover:-translate-y-1.5 hover:border-clay hover:bg-sand"
                >
                  <span className="font-display text-[clamp(1.25rem,4vw,2.25rem)] leading-none break-all text-clay">
                    hello@nullen.cc
                  </span>
                  <span aria-hidden="true" className="text-2xl leading-none">
                    →
                  </span>
                </a>
                <p className="mt-4 text-[0.9375rem] text-stone">
                  Opens your email app. Please do not send passwords or API
                  keys.
                </p>
              </div>

              <aside className="h-fit border-4 border-ink bg-sand p-8">
                <h3 className="font-display text-[clamp(1.5rem,3vw,2rem)] leading-none">
                  Helpful details
                </h3>
                <ul className="mt-6 space-y-4 text-[0.9375rem] leading-[1.7]">
                  <li className="border-l-4 border-clay pl-3">
                    The endpoint hostname involved
                  </li>
                  <li className="border-l-4 border-clay pl-3">
                    What you expected and what happened
                  </li>
                  <li className="border-l-4 border-clay pl-3">
                    A sample request or screenshot, if you have one
                  </li>
                </ul>
              </aside>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-32">
        <Container>
          <Reveal
            preset="rise"
            className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end"
          >
            <div>
              <span className="mb-6 inline-block bg-ink px-3 py-1 text-[0.9375rem] text-paper">
                Explore
              </span>
              <h2 className="font-display text-[clamp(2.5rem,8vw,5rem)] leading-none">
                Looking for the APIs?
              </h2>
              <p className="mt-6 max-w-[38rem] leading-[1.8]">
                Browse every endpoint or check the beta limits before you
                write.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/#endpoints" className={primaryButton}>
                All endpoints
              </Link>
              <Link href="/#pricing" className={secondaryButton}>
                Pricing
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
