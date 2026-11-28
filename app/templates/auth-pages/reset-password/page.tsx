"use client";

export const dynamic = "force-static";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

import { AuthSuccess, InputField, SubmitButton } from "../_components/auth-fields";
import { TemplateChrome } from "../_components/template-chrome";
import {
  AUTH_BASE_PATH,
  RESET_COPY,
  isValidEmail,
  wait,
  type AuthFormState,
} from "../_data";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [state, setState] = useState<AuthFormState>("idle");

  function validate(): boolean {
    if (!email.trim()) {
      setError(RESET_COPY.field.required);
      return false;
    }
    if (!isValidEmail(email)) {
      setError(RESET_COPY.field.invalid);
      return false;
    }
    setError("");
    return true;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setState("loading");
    await wait(1400);
    setState("success");
  }

  if (state === "success") {
    return (
      <TemplateChrome active="reset-password">
        <AuthSuccess
          icon={Mail}
          title={RESET_COPY.successTitle}
          description={
            <>
              {RESET_COPY.successLead}{" "}
              <span className="font-medium text-gray-700">{email}</span>{" "}
              {RESET_COPY.successTail}
            </>
          }
          action={
            <Link
              href={`${AUTH_BASE_PATH}/login`}
              className="text-emerald-700 hover:text-emerald-800 text-sm font-medium transition-colors"
            >
              {RESET_COPY.backToSignIn}
            </Link>
          }
        />
      </TemplateChrome>
    );
  }

  return (
    <TemplateChrome active="reset-password">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">{RESET_COPY.title}</h1>
          <p className="text-gray-500 text-sm">{RESET_COPY.subtitle}</p>
        </div>

        <InputField
          id="forgot-email"
          label={RESET_COPY.field.label}
          type="email"
          value={email}
          onChange={(value) => {
            setEmail(value);
            if (error) setError("");
          }}
          error={error}
          icon={Mail}
          placeholder={RESET_COPY.field.placeholder}
          autoComplete={RESET_COPY.field.autoComplete}
        />

        <SubmitButton
          loading={state === "loading"}
          idleLabel={RESET_COPY.submitIdle}
          loadingLabel={RESET_COPY.submitLoading}
        />

        <p className="text-center text-sm text-gray-500">
          {RESET_COPY.switchPrompt}{" "}
          <Link
            href={`${AUTH_BASE_PATH}/login`}
            className="text-emerald-700 hover:text-emerald-800 font-medium transition-colors"
          >
            {RESET_COPY.switchAction}
          </Link>
        </p>
      </form>
    </TemplateChrome>
  );
}
