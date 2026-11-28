"use client";

import { useState, type FormEvent } from "react";

import {
  BrutalButton,
  BrutalInput,
  BrutalTextarea,
} from "@/components/ui/brutal";
import {
  CONTACT_TOPICS,
  EMAIL_REGEX,
  type ContactTopic,
} from "../_data";

type FieldErrors = {
  name?: string;
  email?: string;
  message?: string;
};

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<ContactTopic>(CONTACT_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success">("idle");

  function resetForm() {
    setName("");
    setEmail("");
    setTopic(CONTACT_TOPICS[0]);
    setMessage("");
    setErrors({});
    setSubmitState("idle");
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nextErrors: FieldErrors = {};
    if (!name.trim()) {
      nextErrors.name = "请填写你的称呼";
    }
    if (!email.trim()) {
      nextErrors.email = "邮箱地址不能为空";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "请输入有效的邮箱地址";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "请至少写 10 个字，方便我们了解你的需求";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitState("loading");
    setTimeout(() => {
      setSubmitState("success");
    }, 1200);
  }

  if (submitState === "success") {
    return (
      <div className="border-4 border-black bg-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8">
        <div className="text-5xl mb-4 select-none" aria-hidden="true">
          &#127881; &#10024; &#127881;
        </div>
        <p className="text-2xl font-black">WE GOT YOUR MESSAGE!</p>
        <p className="mt-2 text-zinc-600 font-medium">
          我们已收到你的留言，工作日 24 小时内回复。
        </p>
        <div className="mt-6 border-l-4 border-[#ccff00] pl-4 text-left text-sm">
          <p className="font-black">{name.trim()}</p>
          <p className="text-zinc-600 break-all">{email.trim()}</p>
          <p className="mt-1 text-zinc-600">
            主题：{topic}
          </p>
        </div>
        <BrutalButton variant="primary" size="sm" className="mt-6" onClick={resetForm}>
          再写一条
        </BrutalButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <div>
        <label htmlFor="contact-name" className="block font-black mb-2">
          你的称呼
        </label>
        <BrutalInput
          id="contact-name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          placeholder="怎么称呼你"
          error={!!errors.name}
          disabled={submitState === "loading"}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && (
          <p
            id="contact-name-error"
            role="alert"
            className="mt-2 text-sm font-bold text-[#ff006e] border-l-4 border-[#ff006e] pl-3"
          >
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className="block font-black mb-2">
          邮箱
        </label>
        <BrutalInput
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="you@example.com"
          error={!!errors.email}
          disabled={submitState === "loading"}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
        {errors.email && (
          <p
            id="contact-email-error"
            role="alert"
            className="mt-2 text-sm font-bold text-[#ff006e] border-l-4 border-[#ff006e] pl-3"
          >
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <span className="block font-black mb-2">主题</span>
        <div className="flex flex-wrap gap-3" role="group" aria-label="主题">
          {CONTACT_TOPICS.map((item) => {
            const isActive = topic === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={isActive}
                disabled={submitState === "loading"}
                onClick={() => setTopic(item)}
                className={`px-4 py-2 text-sm font-black border-4 border-black transition-all disabled:opacity-60 ${
                  isActive
                    ? "bg-[#ccff00] translate-x-[2px] translate-y-[2px] shadow-none"
                    : "bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-black mb-2">
          想聊什么
        </label>
        <BrutalTextarea
          id="contact-message"
          rows={6}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          placeholder="简单介绍你的项目、团队规模或遇到的问题"
          error={!!errors.message}
          disabled={submitState === "loading"}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-2 text-sm font-bold text-[#ff006e] border-l-4 border-[#ff006e] pl-3"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div>
        <BrutalButton
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={submitState === "loading"}
        >
          {submitState === "loading" ? "SENDING..." : "发送信息 →"}
        </BrutalButton>
        <p className="mt-3 text-xs text-zinc-500">
          提交即表示你同意我们仅将信息用于回复本次咨询。
        </p>
      </div>
    </form>
  );
}
