"use client";

export const dynamic = "force-static";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, Lock, Mail } from "lucide-react";

import {
  AuthSuccess,
  InputField,
  PasswordToggle,
  SocialAuthButtons,
  SubmitButton,
} from "../_components/auth-fields";
import { TemplateChrome } from "../_components/template-chrome";
import {
  AUTH_BASE_PATH,
  LOGIN_COPY,
  isValidEmail,
  wait,
  type AuthFormState,
  type LoginForm,
} from "../_data";

export default function LoginPage() {
  const [form, setForm] = useState<LoginForm>({ email: "", password: "", remember: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<AuthFormState>("idle");
  const [showPassword, setShowPassword] = useState(false);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!form.email.trim()) next.email = LOGIN_COPY.fields.email.required;
    else if (!isValidEmail(form.email)) next.email = LOGIN_COPY.fields.email.invalid;

    if (!form.password) next.password = LOGIN_COPY.fields.password.required;

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setState("loading");
    await wait(1500);
    setState("success");
    setTimeout(() => setState("idle"), 2500);
  }

  if (state === "success") {
    return (
      <TemplateChrome active="login">
        <AuthSuccess
          icon={Check}
          iconClassName="text-emerald-600"
          title={LOGIN_COPY.successTitle}
          description={
            <>
              <p>{LOGIN_COPY.successBody}</p>
              <div className="w-48 h-1.5 bg-gray-100 rounded-full overflow-hidden mx-auto mt-4">
                <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-full animate-[progress_2.5s_linear_forwards]" />
              </div>
            </>
          }
        />
      </TemplateChrome>
    );
  }

  return (
    <TemplateChrome active="login">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">{LOGIN_COPY.title}</h1>
          <p className="text-gray-500 text-sm">{LOGIN_COPY.subtitle}</p>
        </div>

        <SocialAuthButtons />

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400 font-medium">{LOGIN_COPY.divider}</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <InputField
          id="login-email"
          label={LOGIN_COPY.fields.email.label}
          type="email"
          value={form.email}
          onChange={(value) => setForm({ ...form, email: value })}
          error={errors.email}
          icon={Mail}
          placeholder={LOGIN_COPY.fields.email.placeholder}
          autoComplete={LOGIN_COPY.fields.email.autoComplete}
        />

        <InputField
          id="login-password"
          label={LOGIN_COPY.fields.password.label}
          type={showPassword ? "text" : "password"}
          value={form.password}
          onChange={(value) => setForm({ ...form, password: value })}
          error={errors.password}
          icon={Lock}
          placeholder={LOGIN_COPY.fields.password.placeholder}
          autoComplete={LOGIN_COPY.fields.password.autoComplete}
          rightElement={
            <PasswordToggle
              visible={showPassword}
              onToggle={() => setShowPassword((visible) => !visible)}
            />
          }
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) => setForm({ ...form, remember: event.target.checked })}
              className="w-4 h-4 rounded border-gray-300 text-emerald-700 focus:ring-emerald-600"
            />
            <span className="text-sm text-gray-600">{LOGIN_COPY.remember}</span>
          </label>
          <Link
            href={`${AUTH_BASE_PATH}/reset-password`}
            className="text-sm text-emerald-700 hover:text-emerald-800 font-medium transition-colors"
          >
            {LOGIN_COPY.forgot}
          </Link>
        </div>

        <SubmitButton
          loading={state === "loading"}
          idleLabel={LOGIN_COPY.submitIdle}
          loadingLabel={LOGIN_COPY.submitLoading}
        />

        <p className="text-center text-sm text-gray-500">
          {LOGIN_COPY.switchPrompt}{" "}
          <Link
            href={`${AUTH_BASE_PATH}/signup`}
            className="text-emerald-700 hover:text-emerald-800 font-medium transition-colors"
          >
            {LOGIN_COPY.switchAction}
          </Link>
        </p>
      </form>
    </TemplateChrome>
  );
}
