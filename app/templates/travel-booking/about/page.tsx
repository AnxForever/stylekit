import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Check, Clock, Compass, Mail, MapPin, Phone } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { display, mono } from "../_fonts";
import {
  ABOUT_INTRO,
  ABOUT_STATS,
  BOOKING_STEPS,
  CONTACT,
  DESK_CARDS,
  EDITORS,
  HERO_TRUST,
  TRAVEL_ROUTES,
  TRUST_LEDGER,
} from "../_data";

export const metadata: Metadata = {
  title: "About Wayfare — How we book, and who answers",
  description:
    "How Wayfare books a trip end to end, the trust and safety terms behind every stay, and the desk that answers the telephone at three in the morning.",
};

export default function TravelAboutPage() {
  return (
    <TemplateChrome active="about">
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-14 md:px-8 md:pb-20 md:pt-20">
          <p className={`${mono.className} mb-4 flex items-center gap-2.5 text-[11px] tracking-[0.2em] text-[#C2571B]`}>
            <span className="inline-block h-px w-8 bg-[#C2571B]" />
            ABOUT · SINCE 2019
          </p>
          <div className="grid gap-10 md:grid-cols-[1.15fr_0.85fr] md:items-end">
            <h1 className={`${display.className} text-[2.75rem] leading-[0.98] md:text-[4.4rem]`}>
              A booking house run by the people who <em className="text-[#C2571B]">write the notes.</em>
            </h1>
            <div>
              <p className="max-w-md text-base leading-relaxed text-[#6F6151]">{ABOUT_INTRO}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                {HERO_TRUST.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 text-sm text-[#6F6151]">
                    <Check className="h-4 w-4 text-[#C2571B]" strokeWidth={2.5} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <dl className="mt-12 grid gap-px border border-[#2A2018]/12 bg-[#2A2018]/10 sm:grid-cols-3">
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label} className="bg-[#F6F1E7] px-6 py-6">
                <dt className={`${mono.className} text-3xl text-[#2A2018]`}>{stat.value}</dt>
                <dd className="mt-1 text-xs text-[#8A7A64]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── How we book ─────────────────────────────────────────── */}
      <section id="how-we-book" className="relative z-10 scroll-mt-24 border-y border-[#2A2018]/10 bg-[#EFE7D6]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>01 / HOW WE BOOK</p>
          <div className="grid gap-10 md:grid-cols-[1fr_0.8fr] md:items-end">
            <h2 className={`${display.className} max-w-xl text-4xl leading-[1.03] md:text-5xl`}>
              Four steps, one reference number, <em className="text-[#C2571B]">no switchboard.</em>
            </h2>
            <p className="max-w-sm text-base leading-relaxed text-[#6F6151]">
              We hold the rooms ourselves, so the answer you get is the answer the house gave us. Nothing is charged until every leg of the trip
              has said yes in writing.
            </p>
          </div>

          <ol className="mt-12 grid gap-px bg-[#2A2018]/10 md:grid-cols-2">
            {BOOKING_STEPS.map((step) => (
              <li key={step.step} className="bg-[#F6F1E7] p-8">
                <p className={`${mono.className} text-[11px] tracking-[0.18em] text-[#C2571B]`}>{step.step}</p>
                <h3 className={`${display.className} mt-3 text-2xl`}>{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6F6151]">{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href={TRAVEL_ROUTES.stays}
              className="group inline-flex items-center gap-2 bg-[#C2571B] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#9E4413]"
            >
              Browse the stays
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <p className="text-sm text-[#6F6151]">Every house on the list has been slept in by an editor.</p>
          </div>
        </div>
      </section>

      {/* ── Trust ───────────────────────────────────────────────── */}
      <section id="trust" className="relative z-10 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>02 / TRUST AND SAFETY</p>
          <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-start">
            <div>
              <h2 className={`${display.className} text-4xl leading-[1.03] md:text-5xl`}>
                The terms, <em className="text-[#C2571B]">in plain words.</em>
              </h2>
              <p className="mt-5 max-w-sm text-base leading-relaxed text-[#6F6151]">
                Nothing here is buried in a checkbox. If a rule must exist, it gets a sentence, not a paragraph.
              </p>
              <span className="mt-8 grid h-11 w-11 place-items-center rounded-full border border-[#C2571B]/40 text-[#C2571B]">
                <BadgeCheck className="h-5 w-5" strokeWidth={1.6} />
              </span>
            </div>

            <div className="border-t border-[#2A2018]/12">
              {TRUST_LEDGER.map((item) => (
                <div key={item.title} className="border-b border-[#2A2018]/12 py-5">
                  <h3 className={`${display.className} text-xl`}>{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6F6151]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Editors, careers, press ─────────────────────────────── */}
      <section id="editors" className="relative z-10 scroll-mt-24 border-y border-[#2A2018]/10 bg-[#EFE7D6]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>03 / THE EDITORS</p>
          <h2 className={`${display.className} max-w-2xl text-4xl leading-[1.03] md:text-5xl`}>
            Three people, one notebook, <em className="text-[#C2571B]">eleven years.</em>
          </h2>

          <div className="mt-10 grid gap-px bg-[#2A2018]/10 md:grid-cols-3">
            {EDITORS.map((editor) => (
              <article key={editor.name} className="bg-[#F6F1E7] p-8">
                <span className={`${mono.className} grid h-11 w-11 place-items-center rounded-full border border-[#2A2018]/20 text-xs text-[#C2571B]`}>
                  {editor.name
                    .split(" ")
                    .map((part) => part.charAt(0))
                    .join("")}
                </span>
                <h3 className={`${display.className} mt-5 text-2xl`}>{editor.name}</h3>
                <p className={`${mono.className} mt-1 text-[10px] uppercase tracking-[0.16em] text-[#A89A85]`}>{editor.role}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#6F6151]">{editor.note}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <div id="careers" className="scroll-mt-24 border border-[#2A2018]/15 bg-[#FBF8F1] p-7">
              <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#C2571B]`}>CAREERS</p>
              <h3 className={`${display.className} mt-3 text-2xl`}>We hire slowly, and only walkers.</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6F6151]">
                One opening a year, usually for someone who has already lived where we send people. Write to the desk with a trip you planned for
                yourself, not a CV.
              </p>
              <Link
                href="#desk"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#C2571B] transition-colors hover:text-[#9E4413]"
              >
                Write to the desk
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div id="press" className="scroll-mt-24 border border-[#2A2018]/15 bg-[#FBF8F1] p-7">
              <p className={`${mono.className} text-[10px] tracking-[0.18em] text-[#C2571B]`}>PRESS</p>
              <h3 className={`${display.className} mt-3 text-2xl`}>The journal, quoted elsewhere.</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6F6151]">
                Our field notes have run in three travel desks and one weather column. For interviews or photography, the editors answer directly
                through the same desk number.
              </p>
              <Link
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#C2571B] transition-colors hover:text-[#9E4413]"
              >
                Press enquiries
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── The desk ────────────────────────────────────────────── */}
      <section className="relative z-10">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <p className={`${mono.className} mb-4 text-[11px] tracking-[0.2em] text-[#C2571B]`}>04 / THE DESK</p>
          <h2 className={`${display.className} max-w-2xl text-4xl leading-[1.03] md:text-5xl`}>
            Someone is awake, <em className="text-[#C2571B]">whatever the hour.</em>
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {DESK_CARDS.map((card, i) => (
              <article
                key={card.title}
                id={card.id}
                className="scroll-mt-24 border border-[#2A2018]/15 bg-[#FBF8F1] p-7"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full border border-[#C2571B]/40 text-[#C2571B]">
                  {i === 0 ? <Compass className="h-4 w-4" strokeWidth={1.8} /> : i === 1 ? <Clock className="h-4 w-4" strokeWidth={1.8} /> : <BadgeCheck className="h-4 w-4" strokeWidth={1.8} />}
                </span>
                <h3 className={`${display.className} mt-5 text-2xl`}>{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6F6151]">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact strip ───────────────────────────────────────── */}
      <section id="contact" className="relative z-10 scroll-mt-24 overflow-hidden border-t border-[#2A2018]/10 bg-[#C2571B] text-[#F6F1E7]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle, rgba(246,241,231,0.4) 1px, transparent 1px)", backgroundSize: "24px 24px" }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_0.9fr] md:items-center md:px-8 md:py-20">
          <div>
            <p className={`${mono.className} mb-4 flex items-center gap-2 text-[11px] tracking-[0.2em] text-[#F6F1E7]/80`}>
              <Mail className="h-3.5 w-3.5" />
              THE DESK
            </p>
            <h2 className={`${display.className} text-4xl leading-[1.05] md:text-5xl`}>
              One number, <em>a person, every time.</em>
            </h2>
            <p className="mt-4 max-w-md text-[#F6F1E7]/80">{CONTACT.hours}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={TRAVEL_ROUTES.stays}
                className="group inline-flex items-center gap-2 bg-[#2A2018] px-6 py-3.5 text-sm font-semibold text-[#F6F1E7] transition-colors hover:bg-[#1c150e]"
              >
                Start with a stay
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={`${TRAVEL_ROUTES.about}#how-we-book`}
                className="text-sm text-[#F6F1E7]/80 underline-offset-4 transition-colors hover:text-[#F6F1E7] hover:underline"
              >
                How booking works
              </Link>
            </div>
          </div>

          <dl className="space-y-4 border border-[#F6F1E7]/35 bg-[#F6F1E7]/10 px-5 py-6">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F6F1E7]/70" />
              <div>
                <dt className={`${mono.className} text-[10px] tracking-[0.16em] text-[#F6F1E7]/60`}>EMAIL</dt>
                <dd className="text-sm">{CONTACT.email}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F6F1E7]/70" />
              <div>
                <dt className={`${mono.className} text-[10px] tracking-[0.16em] text-[#F6F1E7]/60`}>TELEPHONE</dt>
                <dd className="text-sm">{CONTACT.phone}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F6F1E7]/70" />
              <div>
                <dt className={`${mono.className} text-[10px] tracking-[0.16em] text-[#F6F1E7]/60`}>OFFICE</dt>
                <dd className="text-sm">{CONTACT.address}</dd>
              </div>
            </div>
          </dl>
        </div>
      </section>
    </TemplateChrome>
  );
}
