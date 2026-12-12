"use client";

import { useState } from "react";
import { CheckCircle, Loader2 } from "lucide-react";

import { NEWSLETTER } from "../_data";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SubscribeState = "idle" | "loading" | "success";

export function NewsletterCard() {
  const [email, setEmail] = useState<string>("");
  const [emailError, setEmailError] = useState<string>("");
  const [subscribeState, setSubscribeState] = useState<SubscribeState>("idle");

  function handleSubscribe() {
    setEmailError("");
    if (!email.trim()) {
      setEmailError(NEWSLETTER.requiredError);
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      setEmailError(NEWSLETTER.invalidError);
      return;
    }
    setSubscribeState("loading");
    setTimeout(() => {
      setSubscribeState("success");
    }, 1500);
  }

  return (
    <div className="bg-gray-900 text-white rounded-xl p-5">
      <h3 className="font-semibold mb-2">{NEWSLETTER.heading}</h3>
      <p className="text-sm text-gray-400 mb-4">{NEWSLETTER.body}</p>

      {subscribeState === "success" ? (
        <div className="flex flex-col items-center text-center py-4 gap-3">
          <CheckCircle className="w-8 h-8 text-emerald-400" />
          <p className="text-sm text-emerald-400 font-medium">
            {NEWSLETTER.successTitle}
          </p>
          <p className="text-xs text-gray-500">{NEWSLETTER.successBody}</p>
        </div>
      ) : (
        <>
          <input
            type="email"
            placeholder={NEWSLETTER.placeholder}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229) return;
              handleSubscribe();
            }}
            className={`w-full px-3 py-2.5 bg-gray-800 border rounded-lg text-sm text-white placeholder:text-gray-500 focus:outline-none transition-colors mb-1 ${
              emailError
                ? "border-red-500 focus:border-red-400"
                : "border-gray-700 focus:border-gray-500"
            }`}
          />
          {emailError && (
            <p className="text-xs text-red-400 mb-2">{emailError}</p>
          )}
          {!emailError && <div className="mb-2" />}
          <button
            onClick={handleSubscribe}
            disabled={subscribeState === "loading"}
            className="w-full py-2.5 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {subscribeState === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                {NEWSLETTER.loadingLabel}
              </>
            ) : (
              NEWSLETTER.buttonLabel
            )}
          </button>
        </>
      )}
    </div>
  );
}
