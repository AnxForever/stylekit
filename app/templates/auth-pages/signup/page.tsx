"use client";

export const dynamic = "force-static";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AlertCircle, Lock, Mail, User } from "lucide-react";

import {
  AuthSuccess,
  InputField,
  PasswordStrengthBar,
  PasswordToggle,
  SubmitButton,
} from "../_components/auth-fields";
import { TemplateChrome } from "../_components/template-chrome";
import {
  AUTH_BASE_PATH,
  SIGNUP_COPY,
  isValidEmail,
  wait,
  type AuthFormState,
  type SignupForm,
} from "../_data";

export default function SignupPage() {
  const [form, setForm] = useState<SignupForm>({
    name: "",
    email: "",
    password: "",
    confirm: "",
    terms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<AuthFormState>("idle");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = SIGNUP_COPY.fields.name.required;
    else if (form.name.trim().length < 2) next.name = SIGNUP_COPY.fields.name.invalid;

    if (!form.email.trim()) next.email = SIGNUP_COPY.fields.email.required;
    else if (!isValidEmail(form.email)) next.email = SIGNUP_COPY.fields.email.invalid;

    if (!form.password) next.password = SIGNUP_COPY.fields.password.required;
    else if (form.password.length < 8) next.password = SIGNUP_COPY.fields.password.invalid;

    if (!form.confirm) next.confirm = SIGNUP_COPY.fields.confirm.required;
    else if (form.confirm !== form.password) next.confirm = SIGNUP_COPY.fields.confirm.invalid;

    if (!form.terms) next.terms = SIGNUP_COPY.terms.required;

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setState("loading");
    await wait(1600);
    setState("success");
  }

  if (state === "success") {
    return (
      <TemplateChrome active="signup">
        <AuthSuccess
          icon={Mail}
          title={SIGNUP_COPY.successTitle}
          description={SIGNUP_COPY.successBody}
          action={
            <Link
              href={`${AUTH_BASE_PATH}/login`}
              className="text-emerald-700 hover:text-emerald-800 text-sm font-medium transition-colors"
            >
              {SIGNUP_COPY.backToSignIn}
            </Link>
          }
        />
      </TemplateChrome>
    );
  }

  return (
    <TemplateChrome active="signup">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">{SIGNUP_COPY.title}</h1>
          <p className="text-gray-500 text-sm">{SIGNUP_COPY.subtitle}</p>
        </div>

        <InputField
          id="reg-name"
          label={SIGNUP_COPY.fields.name.label}
          value={form.name}
          onChange={(value) => setForm({ ...form, name: value })}
          error={errors.name}
          icon={User}
          placeholder={SIGNUP_COPY.fields.name.placeholder}
          autoComplete={SIGNUP_COPY.fields.name.autoComplete}
        />

        <InputField
          id="reg-email"
          label={SIGNUP_COPY.fields.email.label}
          type="email"
          value={form.email}
          onChange={(value) => setForm({ ...form, email: value })}
          error={errors.email}
          icon={Mail}
          placeholder={SIGNUP_COPY.fields.email.placeholder}
          autoComplete={SIGNUP_COPY.fields.email.autoComplete}
        />

        <div className="space-y-2">
          <InputField
            id="reg-password"
            label={SIGNUP_COPY.fields.password.label}
            type={showPassword ? "text" : "password"}
            value={form.password}
            onChange={(value) => setForm({ ...form, password: value })}
            error={errors.password}
            icon={Lock}
            placeholder={SIGNUP_COPY.fields.password.placeholder}
            autoComplete={SIGNUP_COPY.fields.password.autoComplete}
            rightElement={
              <PasswordToggle
                visible={showPassword}
                onToggle={() => setShowPassword((visible) => !visible)}
              />
            }
          />
          <PasswordStrengthBar password={form.password} />
        </div>

        <InputField
          id="reg-confirm"
          label={SIGNUP_COPY.fields.confirm.label}
          type={showConfirm ? "text" : "password"}
          value={form.confirm}
          onChange={(value) => setForm({ ...form, confirm: value })}
          error={errors.confirm}
          icon={Lock}
          placeholder={SIGNUP_COPY.fields.confirm.placeholder}
          autoComplete={SIGNUP_COPY.fields.confirm.autoComplete}
          rightElement={
            <PasswordToggle
              visible={showConfirm}
              onToggle={() => setShowConfirm((visible) => !visible)}
            />
          }
        />

        <div className="space-y-1">
          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.terms}
              onChange={(event) => setForm({ ...form, terms: event.target.checked })}
              className="mt-0.5 w-4 h-4 rounded border-gray-300 text-emerald-700 focus:ring-emerald-600 flex-shrink-0"
            />
            <span className="text-sm text-gray-600">
              {SIGNUP_COPY.terms.lead}{" "}
              <Link
                href={`${AUTH_BASE_PATH}/legal/terms`}
                className="text-emerald-700 font-medium hover:text-emerald-800"
              >
                {SIGNUP_COPY.terms.termsLabel}
              </Link>{" "}
              {SIGNUP_COPY.terms.conjunction}{" "}
              <Link
                href={`${AUTH_BASE_PATH}/legal/privacy`}
                className="text-emerald-700 font-medium hover:text-emerald-800"
              >
                {SIGNUP_COPY.terms.privacyLabel}
              </Link>
            </span>
          </label>
          {errors.terms && (
            <p className="flex items-center gap-1.5 text-xs text-red-500 pl-6">
              <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
              {errors.terms}
            </p>
          )}
        </div>

        <SubmitButton
          loading={state === "loading"}
          idleLabel={SIGNUP_COPY.submitIdle}
          loadingLabel={SIGNUP_COPY.submitLoading}
        />

        <p className="text-center text-sm text-gray-500">
          {SIGNUP_COPY.switchPrompt}{" "}
          <Link
            href={`${AUTH_BASE_PATH}/login`}
            className="text-emerald-700 hover:text-emerald-800 font-medium transition-colors"
          >
            {SIGNUP_COPY.switchAction}
          </Link>
        </p>
      </form>
    </TemplateChrome>
  );
}
