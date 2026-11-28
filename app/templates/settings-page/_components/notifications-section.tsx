"use client";

import { useState } from "react";

import {
  INITIAL_NOTIFICATIONS,
  NOTIFICATION_OPTIONS,
  type NotificationKey,
  type NotificationPreferences,
  type SaveState,
} from "../_data";

export function NotificationsSection() {
  const [notifications, setNotifications] = useState<NotificationPreferences>({
    ...INITIAL_NOTIFICATIONS,
  });
  const [saveState, setSaveState] = useState<SaveState>("idle");

  function toggleNotification(key: NotificationKey) {
    setNotifications((current) => {
      const next = { ...current };
      next[key] = !next[key];
      return next;
    });
    setSaveState("idle");
  }

  function handleSave() {
    setSaveState("loading");
    setTimeout(() => {
      setSaveState("success");
      setTimeout(() => setSaveState("idle"), 3000);
    }, 1500);
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
      <h2 className="text-lg font-semibold mb-6">Notification Preferences</h2>

      {saveState === "success" && (
        <div className="mb-6 flex items-center gap-2 px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-lg text-sm text-emerald-700">
          <span className="font-medium">Preferences saved!</span>
          <span className="text-emerald-600">Your notification settings have been updated.</span>
        </div>
      )}

      <div className="space-y-6">
        {NOTIFICATION_OPTIONS.map((item) => (
          <div key={item.key} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
            <div>
              <div className="text-sm font-medium">{item.title}</div>
              <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
            </div>
            <button
              onClick={() => toggleNotification(item.key)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                notifications[item.key] ? "bg-blue-600" : "bg-gray-200"
              }`}
              role="switch"
              aria-checked={notifications[item.key]}
              aria-label={item.title}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  notifications[item.key] ? "translate-x-[22px]" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
        ))}
      </div>

      <div className="flex justify-end pt-6 border-t border-gray-100">
        <button
          onClick={handleSave}
          disabled={saveState === "loading"}
          className="px-6 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed min-w-[160px] text-center"
        >
          {saveState === "loading" ? "Saving..." : "Save Preferences"}
        </button>
      </div>
    </div>
  );
}
