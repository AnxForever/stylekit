"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

import { PUBLICATION } from "../_data";

type SubscribeState = "idle" | "loading" | "success";

function validateEmail(value: string): string {
  if (!value.trim()) return "Please enter your email address.";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(value)) return "Please enter a valid email address.";
  return "";
}

export function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subscribeState, setSubscribeState] = useState<SubscribeState>("idle");

  function handleSubscribe() {
    const error = validateEmail(email);
    if (error) {
      setEmailError(error);
      return;
    }
    setEmailError("");
    setSubscribeState("loading");
    setTimeout(() => {
      setSubscribeState("success");
    }, 1400);
  }

  return (
    <section
      id="subscribe"
      className="border-t border-zinc-200 bg-zinc-50 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="max-w-xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-10 h-10 bg-zinc-900 flex items-center justify-center">
              <Mail className="w-5 h-5 text-white" />
            </div>
          </div>

          <h2 className="font-serif italic text-3xl text-zinc-900 mb-3">
            {PUBLICATION.newsletter.title}
          </h2>
          <p className="text-sm text-zinc-500 leading-relaxed mb-8">
            {PUBLICATION.newsletter.body}
          </p>

          {subscribeState === "success" ? (
            <div className="py-6 border border-emerald-200 bg-emerald-50 text-center">
              <p className="font-serif italic text-lg text-emerald-800 mb-1">
                {PUBLICATION.newsletter.successTitle}
              </p>
              <p className="text-xs text-emerald-600">
                {PUBLICATION.newsletter.successBody}
              </p>
            </div>
          ) : (
            <div>
              <div className="flex gap-0 border border-zinc-300 bg-white focus-within:border-zinc-700 transition-colors">
                <input
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (emailError) setEmailError("");
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter") return;
                    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
                    handleSubscribe();
                  }}
                  placeholder="your@email.com"
                  aria-label="Email address"
                  className="flex-1 px-4 py-3.5 text-sm bg-transparent focus:outline-none text-zinc-900 placeholder:text-zinc-400"
                  disabled={subscribeState === "loading"}
                />
                <button
                  type="button"
                  onClick={handleSubscribe}
                  disabled={subscribeState === "loading"}
                  className="px-6 py-3.5 bg-zinc-900 text-white text-xs tracking-widest uppercase hover:bg-zinc-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {subscribeState === "loading" ? "Subscribing..." : "Subscribe"}
                </button>
              </div>

              {emailError && (
                <p className="mt-2 text-xs text-rose-600 text-left">
                  {emailError}
                </p>
              )}

              <p className="mt-4 text-[10px] text-zinc-400 tracking-wide">
                {PUBLICATION.newsletter.note}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
