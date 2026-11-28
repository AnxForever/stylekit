"use client";

import { useState } from "react";
import { Globe } from "lucide-react";

import {
  EMAIL_REGEX,
  INITIAL_PROFILE,
  LANGUAGE_OPTIONS,
  type ProfileErrors,
  type ProfileForm,
  type SaveState,
} from "../_data";

export function ProfileSection() {
  const [profileForm, setProfileForm] = useState<ProfileForm>({ ...INITIAL_PROFILE });
  const [profileErrors, setProfileErrors] = useState<ProfileErrors>({});
  const [profileSaveState, setProfileSaveState] = useState<SaveState>("idle");

  const avatarInitials =
    (profileForm.firstName.charAt(0) || "").toUpperCase() +
    (profileForm.lastName.charAt(0) || "").toUpperCase() || "?";

  function validateProfile() {
    const errors: ProfileErrors = {};
    if (!profileForm.firstName.trim()) errors.firstName = "First name is required.";
    if (!profileForm.lastName.trim()) errors.lastName = "Last name is required.";
    if (!profileForm.email.trim()) {
      errors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(profileForm.email)) {
      errors.email = "Enter a valid email address.";
    }
    return errors;
  }

  function handleProfileSave() {
    const errors = validateProfile();
    if (Object.keys(errors).length > 0) {
      setProfileErrors(errors);
      return;
    }
    setProfileErrors({});
    setProfileSaveState("loading");
    setTimeout(() => {
      setProfileSaveState("success");
      setTimeout(() => setProfileSaveState("idle"), 3000);
    }, 1500);
  }

  function handleProfileCancel() {
    setProfileForm({ ...INITIAL_PROFILE });
    setProfileErrors({});
    setProfileSaveState("idle");
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
      <h2 className="text-lg font-semibold mb-6">Profile Information</h2>

      {/* Save banner */}
      {profileSaveState === "success" && (
        <div className="mb-6 flex items-center gap-2 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700">
          <span className="font-medium">Changes saved!</span>
          <span className="text-emerald-600">Your profile has been updated.</span>
        </div>
      )}
      {profileSaveState === "error" && (
        <div className="mb-6 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
          Something went wrong. Please try again.
        </div>
      )}

      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-xl font-bold text-blue-600 select-none">
          {avatarInitials}
        </div>
        <div>
          <button className="px-4 py-2 text-sm font-medium border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
            Change Avatar
          </button>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="settings-first-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            First Name
          </label>
          <input
            id="settings-first-name"
            type="text"
            value={profileForm.firstName}
            onChange={(e) => {
              setProfileForm({ ...profileForm, firstName: e.target.value });
              if (profileErrors.firstName) setProfileErrors({ ...profileErrors, firstName: undefined });
            }}
            className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
              profileErrors.firstName ? "border-red-400 bg-red-50" : "border-gray-200"
            }`}
          />
          {profileErrors.firstName && (
            <p className="mt-1 text-xs text-red-600">{profileErrors.firstName}</p>
          )}
        </div>
        <div>
          <label htmlFor="settings-last-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Last Name
          </label>
          <input
            id="settings-last-name"
            type="text"
            value={profileForm.lastName}
            onChange={(e) => {
              setProfileForm({ ...profileForm, lastName: e.target.value });
              if (profileErrors.lastName) setProfileErrors({ ...profileErrors, lastName: undefined });
            }}
            className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
              profileErrors.lastName ? "border-red-400 bg-red-50" : "border-gray-200"
            }`}
          />
          {profileErrors.lastName && (
            <p className="mt-1 text-xs text-red-600">{profileErrors.lastName}</p>
          )}
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="settings-email" className="block text-sm font-medium text-gray-700 mb-1.5">
          Email
        </label>
        <input
          id="settings-email"
          type="email"
          value={profileForm.email}
          onChange={(e) => {
            setProfileForm({ ...profileForm, email: e.target.value });
            if (profileErrors.email) setProfileErrors({ ...profileErrors, email: undefined });
          }}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 ${
            profileErrors.email ? "border-red-400 bg-red-50" : "border-gray-200"
          }`}
        />
        {profileErrors.email && (
          <p className="mt-1 text-xs text-red-600">{profileErrors.email}</p>
        )}
      </div>

      <div className="mb-6">
        <label htmlFor="settings-bio" className="block text-sm font-medium text-gray-700 mb-1.5">
          Bio
        </label>
        <textarea
          id="settings-bio"
          rows={3}
          value={profileForm.bio}
          onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none"
        />
      </div>

      <div className="mb-8">
        <label htmlFor="settings-language" className="block text-sm font-medium text-gray-700 mb-1.5">
          Language
        </label>
        <div className="relative">
          <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            id="settings-language"
            value={profileForm.language}
            onChange={(e) => setProfileForm({ ...profileForm, language: e.target.value })}
            className="w-full sm:w-64 pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 appearance-none bg-white"
          >
            {LANGUAGE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
        <button
          onClick={handleProfileCancel}
          className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleProfileSave}
          disabled={profileSaveState === "loading"}
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed min-w-[130px] text-center"
        >
          {profileSaveState === "loading" ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
