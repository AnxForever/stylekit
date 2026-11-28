"use client";

import { useState, type FormEvent } from "react";

import { BrutalButton, BrutalInput, BrutalSection } from "@/components/ui/brutal";
import { EMAIL_REGEX } from "../_data";

export function SignupForm() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success">("idle");

  function handleEmailSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEmailError("");

    if (!email.trim()) {
      setEmailError("邮箱地址不能为空");
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setEmailError("请输入有效的邮箱地址");
      return;
    }

    setSubmitState("loading");
    setTimeout(() => {
      setSubmitState("success");
    }, 1500);
  }

  return (
    <BrutalSection id="signup" className="py-20 bg-[#ccff00]">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-black mb-6">准备好开始了吗？</h2>
        <p className="text-lg mb-8">立即注册，免费试用 14 天所有功能。无需信用卡。</p>

        {submitState === "success" ? (
          <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
            <div className="text-5xl mb-4 select-none" aria-hidden="true">
              &#127881; &#10024; &#127881;
            </div>
            <p className="text-2xl font-black">WE GOT YOUR EMAIL!</p>
            <p className="mt-2 text-zinc-600 font-medium">
              我们会尽快与你联系，敬请期待。
            </p>
            <BrutalButton
              variant="primary"
              size="sm"
              className="mt-6"
              onClick={() => {
                setSubmitState("idle");
                setEmail("");
                setEmailError("");
              }}
            >
              重新订阅
            </BrutalButton>
          </div>
        ) : (
          <form
            onSubmit={handleEmailSubmit}
            noValidate
            className="flex flex-col gap-3 max-w-md mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <BrutalInput
                type="email"
                placeholder="输入你的邮箱"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError("");
                }}
                error={!!emailError}
                disabled={submitState === "loading"}
                className="flex-1"
                aria-invalid={!!emailError}
                aria-describedby={emailError ? "email-error" : undefined}
              />
              <BrutalButton
                type="submit"
                variant="primary"
                disabled={submitState === "loading"}
              >
                {submitState === "loading" ? "SENDING..." : "立即开始 →"}
              </BrutalButton>
            </div>
            {emailError && (
              <p
                id="email-error"
                role="alert"
                className="text-left text-sm font-bold text-[#ff006e] border-l-4 border-[#ff006e] pl-3"
              >
                {emailError}
              </p>
            )}
          </form>
        )}
      </div>
    </BrutalSection>
  );
}
