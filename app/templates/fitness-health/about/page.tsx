import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";

import { TemplateChrome } from "../_components/template-chrome";
import { FITNESS_COACHES, FITNESS_METHOD, FITNESS_PROGRAMS, FITNESS_SITE } from "../_data";

export const metadata: Metadata = {
  title: "About the Studio - FitPulse",
  description:
    "Meet the coaches, read the method, and find the studio. FitPulse runs small-group strength, endurance, and mobility programs in San Francisco.",
};

const CONTACT_CHANNELS = [
  { label: "Email", value: FITNESS_SITE.email, icon: Mail, href: `mailto:${FITNESS_SITE.email}` },
  { label: "Phone", value: FITNESS_SITE.phone, icon: Phone, href: `tel:${FITNESS_SITE.phone.replace(/[^+\d]/g, "")}` },
  { label: "Studio", value: FITNESS_SITE.address, icon: MapPin, href: null },
  { label: "Hours", value: FITNESS_SITE.hours, icon: Clock, href: null },
] as const;

export default function FitnessAboutPage() {
  return (
    <TemplateChrome active="about">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-14">
        <p className="text-sm font-medium text-emerald-400 mb-3">About the studio</p>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 max-w-3xl">
          {FITNESS_SITE.tagline}
        </h1>
        <p className="max-w-2xl text-gray-400 leading-7 mb-6">{FITNESS_SITE.description}</p>
        <p className="max-w-2xl text-gray-400 leading-7 mb-10">
          The studio opened in {FITNESS_SITE.established} with one rack, a treadmill, and a whiteboard.
          It still runs on the whiteboard: every session is written before the first person arrives,
          every group stays small, and every program gets read against the numbers every four weeks.
        </p>

        <section aria-labelledby="method-heading" className="mb-14">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 id="method-heading" className="text-2xl font-semibold">
                The method
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Four steps, repeated for as long as you train here.
              </p>
            </div>
            <Link
              href="/templates/fitness-health/programs"
              className="hidden sm:flex items-center gap-1 text-sm text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              See the programs
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {FITNESS_METHOD.map((step) => (
              <div key={step.step} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                <p className="text-xs font-bold text-emerald-400 mb-3">{step.step}</p>
                <h3 className="font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-gray-400 leading-6">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="coaches-heading" className="mb-14">
          <h2 id="coaches-heading" className="text-2xl font-semibold mb-1">
            The coaches
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Three coaches, {FITNESS_PROGRAMS.length} programs, and a shared rule: nobody trains
            through pain to hit a number.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            {FITNESS_COACHES.map((coach) => (
              <article key={coach.slug} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <span className="text-emerald-400 font-bold">{coach.initials}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">{coach.name}</h3>
                    <p className="text-xs text-gray-500">{coach.role}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-400 leading-6 mb-4">{coach.bio}</p>
                <p className="text-xs text-gray-500 mb-1">Focus</p>
                <p className="text-sm text-gray-300 mb-4">{coach.focus}</p>
                <ul className="space-y-1">
                  {coach.certifications.map((certification) => (
                    <li key={certification} className="text-xs text-gray-500">
                      {certification}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
          <h2 id="contact-heading" className="text-2xl font-semibold mb-1">
            Contact
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            The fastest way in is a message with your current training and the days you can actually
            attend.
          </p>

          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 grid sm:grid-cols-2 gap-5">
              {CONTACT_CHANNELS.map((channel) => {
                const ChannelIcon = channel.icon;
                const content = (
                  <>
                    <p className="text-xs text-gray-500 mb-1">{channel.label}</p>
                    <p className="text-sm text-gray-300 leading-6">{channel.value}</p>
                  </>
                );
                return (
                  <div key={channel.label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gray-800 flex items-center justify-center shrink-0">
                      <ChannelIcon className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    </div>
                    {channel.href ? (
                      <a href={channel.href} className="hover:text-white transition-colors">
                        {content}
                      </a>
                    ) : (
                      <div>{content}</div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="bg-gray-900 border border-emerald-500/30 rounded-xl p-6">
              <h3 className="font-semibold mb-2">Start with an assessment</h3>
              <p className="text-sm text-gray-400 leading-6 mb-5">
                Ninety minutes, one coach, and a written recommendation. If the studio is not the
                right fit, you still leave with a plan.
              </p>
              <Link
                href="/templates/fitness-health/programs"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-emerald-400"
              >
                Choose a program
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </TemplateChrome>
  );
}
