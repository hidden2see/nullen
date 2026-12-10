import type { Metadata } from "next";
import type { ReactNode } from "react";
import Reveal from "@/components/reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Nullen",
  description:
    "Free beta API endpoints for temporary mail, DNS, screenshots, IP lookups, QR codes, and more.",
};

const endpoints = [
  {
    name: "mail.nullen.cc",
    tier: "Flagship Service",
    description:
      "Temporary inboxes, JSON 2FA/OTP extraction, forwarding aliases, inbound webhooks, and MX checks.",
  },
  {
    name: "ip.nullen.cc",
    tier: "Utility API",
    description: "IP geolocation, ASN lookup, and VPN/Tor/proxy detection.",
  },
  {
    name: "shot.nullen.cc",
    tier: "Utility API",
    description:
      "Headless webpage screenshots (PNG/WebP) and HTML-to-PDF rendering.",
  },
  {
    name: "meta.nullen.cc",
    tier: "Utility API",
    description: "OpenGraph metadata, favicon, and link-preview extraction.",
  },
  {
    name: "dns.nullen.cc",
    tier: "Utility API",
    description:
      "Live DNS record lookups, WHOIS data, and SSL certificate expiration monitoring.",
  },
  {
    name: "img.nullen.cc",
    tier: "Utility API",
    description:
      "On-the-fly image resizing, WebP/AVIF conversion, and EXIF metadata stripping.",
  },
  {
    name: "qr.nullen.cc",
    tier: "Utility API",
    description:
      "Static QR/barcode generation and editable dynamic QR links with scan analytics.",
  },
  {
    name: "safe.nullen.cc",
    tier: "Utility API",
    description:
      "Real-time phishing, malware, and scam URL reputation checks.",
  },
  {
    name: "sec.nullen.cc",
    tier: "Utility API",
    description:
      "Cryptographic token generation, password entropy scoring, and breach audits.",
  },
];

const faqs = [
  {
    question: "Are the APIs free?",
    answer: "Yes, all the APIs are free while the service is in beta.",
  },
  {
    question: "How many requests can I make per minute?",
    answer: "Each API allows 45 requests per minute during the beta.",
  },
  {
    question: "Is the service finished?",
    answer: "Not yet, the service is currently in beta.",
  },
  {
    question: "What can I do with the mail API?",
    answer:
      "mail.nullen.cc offers temporary inboxes, JSON 2FA/OTP extraction, forwarding aliases, inbound webhooks, and MX checks.",
  },
];

function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-[calc(100%-3rem)] max-w-[80rem]", className)}>
      {children}
    </div>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <>
      <span className="mb-6 inline-block bg-ink px-3 py-1 text-[0.9375rem] text-paper">
        {number}
      </span>
      <h2 className="mb-6 font-display text-[clamp(3rem,10vw,7rem)] leading-none">
        {title}
      </h2>
    </>
  );
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit items-center bg-tint px-3 py-1 text-xs font-semibold text-soot">
      {children}
    </span>
  );
}

export default function Home() {
  return (
    <>
      <main className="text-soot">
        <section className="border-b-4 border-clay bg-night py-32 text-cream">
          <Container>
            <h1 className="animate-drop font-display text-[clamp(5rem,20vw,14rem)] leading-none text-cream motion-reduce:animate-none">
              Nullen
            </h1>
            <p className="mt-12 max-w-[40rem] animate-drop-late border-l-[6px] border-clay pl-4 leading-[1.8] motion-reduce:animate-none">
              API endpoints for all sorts of stuff, from temp mail to DNS
              queries and site screenshots. The service is in beta.
            </p>
          </Container>
        </section>

        <section className="border-b-4 border-ink py-32">
          <Container>
            <SectionHeading number="01" title="Flagship" />
            <Reveal
              preset="rise"
              className="flex flex-col gap-4 border-4 border-ink bg-sand p-8"
            >
              <Badge>Flagship Service</Badge>
              <h3 className="my-3 font-display text-[clamp(2rem,6vw,4rem)] leading-none break-words">
                mail.nullen.cc
              </h3>
              <p className="max-w-[42rem] leading-[1.8]">
                Temporary inboxes, JSON 2FA/OTP extraction, forwarding aliases,
                inbound webhooks, and MX checks.
              </p>
            </Reveal>
          </Container>
        </section>

        <section id="endpoints" className="scroll-mt-24 border-b-4 border-ink py-32">
          <Container>
            <SectionHeading number="02" title="Endpoints" />
            <Reveal
              preset="cascade"
              className="grid grid-cols-1 gap-8 min-[40rem]:grid-cols-2 min-[60rem]:grid-cols-3"
            >
              {endpoints.map((endpoint, index) => (
                <article
                  key={endpoint.name}
                  className="border-4 border-ink bg-paper p-6 leading-[1.7] transition-[translate,background-color,border-color] duration-[250ms] ease-[cubic-bezier(0.22,0.9,0.3,1)] hover:-translate-x-1.5 hover:-translate-y-1.5 hover:border-clay hover:bg-sand"
                >
                  <span className="mb-2 block text-[0.9375rem] text-stone">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mb-3 font-display text-[clamp(1.375rem,1.25rem+0.6vw,1.75rem)] leading-none break-words text-clay">
                    {endpoint.name}
                  </h3>
                  <p>
                    <Badge>{endpoint.tier}</Badge>
                  </p>
                  <p>{endpoint.description}</p>
                </article>
              ))}
            </Reveal>
          </Container>
        </section>

        <section
          id="pricing"
          className="scroll-mt-24 border-b-4 border-ink bg-sand py-32"
        >
          <Container>
            <SectionHeading number="03" title="Free beta" />
            <Reveal preset="rise" className="border-4 border-ink bg-paper p-8">
              <p className="mb-4 font-display text-[clamp(3rem,12vw,8rem)] leading-none text-clay">
                45 req / min
              </p>
              <p className="text-[0.9375rem]">
                The service is in beta and all the APIs are free, with 45
                requests per minute.
              </p>
            </Reveal>
          </Container>
        </section>

        <section className="border-b-4 border-ink py-32">
          <Container>
            <SectionHeading number="04" title="Questions" />
            <Reveal preset="fade" className="border-t-[3px] border-ink/20">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group mb-4 border-b-[3px] border-ink/20"
                >
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 py-4 font-display text-[clamp(1.125rem,1.05rem+0.35vw,1.3125rem)] leading-[0.95] [&::-webkit-details-marker]:hidden after:block after:h-2 after:w-2 after:flex-none after:translate-y-[-0.2em] after:rotate-45 after:border-r-2 after:border-b-2 after:border-current after:transition-transform after:duration-150 after:content-[''] group-open:after:translate-y-[0.1em] group-open:after:-rotate-[135deg]">
                    {faq.question}
                  </summary>
                  <div className="max-w-[65ch] pb-6">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </Reveal>
          </Container>
        </section>

        <section
          id="contact"
          className="scroll-mt-24 border-b-4 border-ink py-32"
        >
          <Container>
            <SectionHeading number="05" title="Try them" />
            <Reveal preset="rise" className="mt-6">
              <a
                href="#endpoints"
                className="inline-flex items-center justify-center border-[3px] border-ink bg-ink px-6 py-3 text-[0.9375rem] font-semibold leading-[1.2] text-paper transition-[translate,background-color] duration-[250ms] ease-[cubic-bezier(0.22,0.9,0.3,1)] hover:-translate-x-1 hover:-translate-y-1 hover:bg-[var(--button-hover)]"
              >
                See all endpoints
              </a>
            </Reveal>
          </Container>
        </section>
      </main>

      <footer className="border-t-4 border-clay bg-night py-12 text-cream">
        <Container className="py-6">
          <p className="text-[0.9375rem]">Nullen</p>
        </Container>
      </footer>
    </>
  );
}
