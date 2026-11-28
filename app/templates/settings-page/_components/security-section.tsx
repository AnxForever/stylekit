"use client";

import { useState } from "react";
import { Eye, EyeOff, Key } from "lucide-react";

import {
  INITIAL_PASSWORD_FORM,
  INITIAL_SESSIONS,
  type PasswordErrors,
  type PasswordForm,
  type SaveState,
  type Session,
} from "../_data";

type PasswordField = keyof PasswordForm;

export function SecuritySection() {
  const [passwordForm, setPasswordForm] = useState<PasswordForm>({ ...INITIAL_PASSWORD_FORM });
  const [passwordErrors, setPasswordErrors] = useState<PasswordErrors>({});
  const [passwordSaveState, setPasswordSaveState] = useState<SaveState>("idle");
  const [showPasswords, setShowPasswords] = useState<Record<PasswordField, boolean>>({
    current: false,
    newPass: false,
    confirm: false,
  });

  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [sessions, setSessions] = useState<Session[]>(INITIAL_SESSIONS);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  const hasOtherSessions = sessions.some((session) => !session.current);

  function validatePassword() {
    const errors: PasswordErrors = {};
    if (!passwordForm.current.trim()) errors.current = "Current password is required.";
    if (!passwordForm.newPass) {
      errors.newPass = "New password is required.";
    } else if (passwordForm.newPass.length < 8) {
      errors.newPass = "Password must be at least 8 characters.";
    }
    if (!passwordForm.confirm) {
      errors.confirm = "Please confirm your new password.";
    } else if (passwordForm.confirm !== passwordForm.newPass) {
      errors.confirm = "Passwords do not match.";
    }
    return errors;
  }

  function handlePasswordSave() {
    const errors = validatePassword();
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }
    setPasswordErrors({});
    setPasswordSaveState("loading");
    setTimeout(() => {
      setPasswordSaveState("success");
      setPasswordForm({ ...INITIAL_PASSWORD_FORM });
      setTimeout(() => setPasswordSaveState("idle"), 3000);
    }, 1500);
  }

  function revokeSession(id: string) {
    setSessions((current) => current.filter((session) => session.id !== id || session.current));
  }

  return (
    <div className="space-y-6">
      {/* Change Password */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold mb-6">Change Password</h2>

        {passwordSaveState === "success" && (
          <div className="mb-4 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700 font-medium">
            Password updated successfully.
          </div>
        )}

        <div className="space-y-4 max-w-md">
          {/* Current password */}
          <div>
            <label htmlFor="current-password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Current Password
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                id="current-password"
                type={showPasswords.current ? "text" : "password"}
                value={passwordForm.current}
                onChange={(e) => {
                  setPasswordForm({ ...passwordForm, current: e.target.value });
                  if (passwordErrors.current) setPasswordErrors({ ...passwordErrors, current: undefined });
                }}
                className={`w-full pl-10 pr-10 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  passwordErrors.current ? "border-red-400 bg-red-50" : "border-gray-200"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showPasswords.current ? "Hide password" : "Show password"}
              >
                {showPasswords.current ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordErrors.current && (
              <p className="mt-1 text-xs text-red-600">{passwordErrors.current}</p>
            )}
          </div>

          {/* New password */}
          <div>
            <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-1.5">
              New Password
            </label>
            <div className="relative">
              <input
                id="new-password"
                type={showPasswords.newPass ? "text" : "password"}
                value={passwordForm.newPass}
                onChange={(e) => {
                  setPasswordForm({ ...passwordForm, newPass: e.target.value });
                  if (passwordErrors.newPass) setPasswordErrors({ ...passwordErrors, newPass: undefined });
                }}
                className={`w-full px-4 pr-10 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  passwordErrors.newPass ? "border-red-400 bg-red-50" : "border-gray-200"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPasswords({ ...showPasswords, newPass: !showPasswords.newPass })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showPasswords.newPass ? "Hide password" : "Show password"}
              >
                {showPasswords.newPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordErrors.newPass && (
              <p className="mt-1 text-xs text-red-600">{passwordErrors.newPass}</p>
            )}
            {!passwordErrors.newPass && passwordForm.newPass.length > 0 && passwordForm.newPass.length < 8 && (
              <p className="mt-1 text-xs text-amber-600">At least 8 characters required ({passwordForm.newPass.length}/8)</p>
            )}
          </div>

          {/* Confirm password */}
          <div>
            <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="confirm-password"
                type={showPasswords.confirm ? "text" : "password"}
                value={passwordForm.confirm}
                onChange={(e) => {
                  setPasswordForm({ ...passwordForm, confirm: e.target.value });
                  if (passwordErrors.confirm) setPasswordErrors({ ...passwordErrors, confirm: undefined });
                }}
                className={`w-full px-4 pr-10 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
                  passwordErrors.confirm ? "border-red-400 bg-red-50" : "border-gray-200"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label={showPasswords.confirm ? "Hide password" : "Show password"}
              >
                {showPasswords.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {passwordErrors.confirm && (
              <p className="mt-1 text-xs text-red-600">{passwordErrors.confirm}</p>
            )}
            {!passwordErrors.confirm && passwordForm.confirm.length > 0 && passwordForm.newPass === passwordForm.confirm && (
              <p className="mt-1 text-xs text-emerald-600">Passwords match.</p>
            )}
          </div>

          <button
            onClick={handlePasswordSave}
            disabled={passwordSaveState === "loading"}
            className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed min-w-[150px]"
          >
            {passwordSaveState === "loading" ? "Updating..." : "Update Password"}
          </button>
        </div>
      </div>

      {/* 2FA */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold mb-2">Two-Factor Authentication</h2>
        <p className="text-sm text-gray-500 mb-4">Add an extra layer of security to your account</p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setTwoFAEnabled(!twoFAEnabled)}
            aria-pressed={twoFAEnabled}
            className={`px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors ${
              twoFAEnabled
                ? "bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100"
                : "border-gray-200 hover:bg-gray-50 text-gray-700"
            }`}
          >
            {twoFAEnabled ? "2FA Enabled" : "Enable 2FA"}
          </button>
          {twoFAEnabled && (
            <span className="text-xs text-emerald-600 font-medium">
              Two-factor authentication is active.
            </span>
          )}
        </div>
      </div>

      {/* Active Sessions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-lg font-semibold mb-2">Active Sessions</h2>
        <p className="text-sm text-gray-500 mb-4">Devices currently signed in to your account</p>
        <div className="space-y-3">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="flex items-center justify-between gap-4 p-4 border border-gray-200 rounded-lg"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <span className="truncate">{session.device}</span>
                  {session.current && (
                    <span className="shrink-0 text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                      This device
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {session.location} - {session.lastActive}
                </div>
              </div>
              {!session.current && (
                <button
                  onClick={() => revokeSession(session.id)}
                  className="shrink-0 px-3 py-1.5 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Revoke
                </button>
              )}
            </div>
          ))}
          {!hasOtherSessions && (
            <p className="text-sm text-gray-500">No other active sessions.</p>
          )}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 rounded-xl border border-red-100 p-6 md:p-8">
        <h2 className="text-lg font-semibold text-red-700 mb-2">Danger Zone</h2>
        <p className="text-sm text-red-600/70 mb-4">Once you delete your account, there is no going back.</p>

        {!showDeleteConfirm ? (
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="px-4 py-2.5 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete Account
          </button>
        ) : (
          <div className="space-y-3 max-w-sm">
            <p className="text-sm text-red-700 font-medium">
              Type <span className="font-mono bg-red-100 px-1 rounded">DELETE</span> to confirm account deletion.
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE to confirm"
              className="w-full px-4 py-2.5 border border-red-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-400/30 focus:border-red-400"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeleteConfirmText("");
                }}
                className="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-white transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={deleteConfirmText !== "DELETE"}
                className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
