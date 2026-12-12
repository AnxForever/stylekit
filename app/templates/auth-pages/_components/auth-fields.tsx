"use client";

import { useState, type ElementType, type ReactNode } from "react";
import { AlertCircle, ArrowRight, Eye, EyeOff, Github } from "lucide-react";

import {
  PASSWORD_STRENGTH_COPY,
  PASSWORD_TOGGLE_COPY,
  SOCIAL_PROVIDERS,
  getPasswordStrength,
  type SocialProviderCopy,
} from "../_data";

// ---------------------------------------------------------------------------
// Text field
// ---------------------------------------------------------------------------

export function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  icon: Icon,
  placeholder,
  rightElement,
  autoComplete,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  icon: ElementType;
  placeholder?: string;
  rightElement?: ReactNode;
  autoComplete?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon className="w-4 h-4 text-gray-400" />
        </div>
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={error ? true : undefined}
          className={`w-full ${rightElement ? "pl-10 pr-10" : "pl-10 pr-4"} py-2.5 rounded-xl border text-sm transition-all duration-200 bg-white outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 ${
            error
              ? "border-red-400 bg-red-50/30 focus:ring-red-400/20 focus:border-red-400"
              : "border-gray-200 hover:border-gray-300"
          }`}
        />
        {rightElement && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            {rightElement}
          </div>
        )}
      </div>
      {error && (
        <p className="flex items-center gap-1.5 text-xs text-red-500">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Password visibility toggle
// ---------------------------------------------------------------------------

export function PasswordToggle({
  visible,
  onToggle,
}: {
  visible: boolean;
  onToggle: () => void;
}) {
  const Icon = visible ? EyeOff : Eye;

  return (
    <button
      type="button"
      onClick={onToggle}
      className="text-gray-400 hover:text-gray-600 transition-colors"
      tabIndex={-1}
      aria-label={visible ? PASSWORD_TOGGLE_COPY.hide : PASSWORD_TOGGLE_COPY.show}
    >
      <Icon className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

// ---------------------------------------------------------------------------
// Submit button
// ---------------------------------------------------------------------------

export function SubmitButton({
  loading,
  idleLabel,
  loadingLabel,
}: {
  loading: boolean;
  idleLabel: string;
  loadingLabel: string;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold rounded-xl shadow-lg shadow-emerald-900/20 hover:shadow-emerald-900/30 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
    >
      {loading ? (
        <>
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          {loadingLabel}
        </>
      ) : (
        <>
          {idleLabel}
          <ArrowRight className="w-4 h-4" />
        </>
      )}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Social sign-in
// ---------------------------------------------------------------------------

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function SocialButton({
  provider,
  onClick,
}: {
  provider: SocialProviderCopy;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all duration-200 text-sm font-medium text-gray-700"
    >
      {provider.id === "google" ? (
        <GoogleIcon className="w-4 h-4" />
      ) : (
        <Github className="w-4 h-4" aria-hidden="true" />
      )}
      {provider.label}
    </button>
  );
}

export function SocialAuthButtons() {
  const [notice, setNotice] = useState("");

  return (
    <div className="space-y-2">
      <div className="flex gap-3">
        {SOCIAL_PROVIDERS.map((provider) => (
          <SocialButton
            key={provider.id}
            provider={provider}
            onClick={() => setNotice(provider.notice)}
          />
        ))}
      </div>
      <p aria-live="polite" className="min-h-[1rem] text-center text-xs text-gray-500">
        {notice}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Password strength meter
// ---------------------------------------------------------------------------

export function PasswordStrengthBar({ password }: { password: string }) {
  if (!password) return null;
  const strength = getPasswordStrength(password);
  const bars = [
    { active: true, color: strength === "weak" ? "bg-red-400" : strength === "fair" ? "bg-yellow-400" : "bg-emerald-500" },
    { active: strength === "fair" || strength === "strong", color: strength === "fair" ? "bg-yellow-400" : "bg-emerald-500" },
    { active: strength === "strong", color: "bg-emerald-500" },
  ];
  const labelColor =
    strength === "weak" ? "text-red-500" : strength === "fair" ? "text-yellow-600" : "text-emerald-600";

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1.5">
        {bars.map((bar, index) => (
          <div
            key={index}
            className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${bar.active ? bar.color : "bg-gray-200"}`}
          />
        ))}
      </div>
      <p className={`text-xs font-medium ${labelColor}`}>
        {PASSWORD_STRENGTH_COPY.prefix}: {PASSWORD_STRENGTH_COPY[strength]}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Success state
// ---------------------------------------------------------------------------

export function AuthSuccess({
  icon: Icon,
  iconClassName = "text-emerald-700",
  title,
  description,
  action,
}: {
  icon: ElementType;
  iconClassName?: string;
  title: string;
  description: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center space-y-4 py-12">
      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
        <Icon className={`w-8 h-8 ${iconClassName}`} />
      </div>
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
        <div className="text-gray-500 text-sm mt-1">{description}</div>
      </div>
      {action}
    </div>
  );
}
