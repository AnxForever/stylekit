"use client";

import { CheckCircle2 } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { TemplateChrome } from "../_components/template-chrome";
import {
  LANGUAGE_OPTIONS,
  NOTIFICATION_SETTINGS,
  PROFILE_DEFAULTS,
  type LanguageOption,
} from "../_data";

export default function WarmDashboardSettingsPage() {
  const [displayName, setDisplayName] = useState(PROFILE_DEFAULTS.displayName);
  const [email, setEmail] = useState(PROFILE_DEFAULTS.email);
  const [language, setLanguage] = useState<LanguageOption>(PROFILE_DEFAULTS.language);
  const [notifications, setNotifications] = useState<boolean[]>(
    NOTIFICATION_SETTINGS.map((setting) => setting.on),
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => setFeedback(null), 2400);
    return () => clearTimeout(timer);
  }, [feedback]);

  function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("更改已保存");
  }

  function toggleNotification(index: number) {
    setNotifications((current) => current.map((on, i) => (i === index ? !on : on)));
    setFeedback("通知偏好已更新");
  }

  return (
    <TemplateChrome active="settings">
      <div className="space-y-6 max-w-2xl">
        <form onSubmit={handleSave} className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">个人设置</h2>
          <p className="text-xs text-gray-400 mb-5">管理您的账户与偏好</p>
          <div className="space-y-4">
            <div>
              <label htmlFor="display-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                显示名称
              </label>
              <input
                id="display-name"
                type="text"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                className="w-full px-4 py-2.5 bg-[#faf8f5] border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4a9d9a]/30 focus:border-[#4a9d9a] transition-all"
              />
            </div>
            <div>
              <label htmlFor="email-address" className="block text-sm font-medium text-gray-700 mb-1.5">
                邮箱地址
              </label>
              <input
                id="email-address"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full px-4 py-2.5 bg-[#faf8f5] border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4a9d9a]/30 focus:border-[#4a9d9a] transition-all"
              />
            </div>
            <div>
              <span className="block text-sm font-medium text-gray-700 mb-1.5">语言</span>
              <div className="inline-flex items-center gap-1 bg-[#faf8f5] rounded-xl p-1" role="group" aria-label="选择语言">
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setLanguage(option)}
                    aria-pressed={language === option}
                    className={`px-4 py-2 text-xs font-medium rounded-lg transition-all duration-200 ${
                      language === option
                        ? "bg-[#4a9d9a] text-white shadow-md shadow-[#4a9d9a]/20"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#4a9d9a] text-white text-sm font-medium rounded-xl shadow-lg shadow-[#4a9d9a]/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              保存更改
            </button>
            <p role="status" aria-live="polite" className="text-xs text-gray-400">
              {feedback ? (
                <span className="inline-flex items-center gap-1.5 font-medium text-[#4a9d9a]">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  {feedback}
                </span>
              ) : (
                "本地演示环境，设置仅保存在当前页面"
              )}
            </p>
          </div>
        </form>

        <div className="bg-white rounded-2xl shadow-xl shadow-black/[0.04] p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">通知设置</h2>
          <p className="text-xs text-gray-400 mb-5">控制您接收通知的方式</p>
          <div className="space-y-4">
            {NOTIFICATION_SETTINGS.map((setting, index) => {
              const isOn = notifications[index];
              return (
                <div key={setting.label} className="flex items-center justify-between gap-4 py-2">
                  <div>
                    <div className="text-sm font-medium text-gray-700">{setting.label}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{setting.desc}</div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isOn}
                    aria-label={setting.label}
                    onClick={() => toggleNotification(index)}
                    className={`w-10 h-6 rounded-full transition-colors duration-200 relative shrink-0 ${
                      isOn ? "bg-[#4a9d9a]" : "bg-gray-200"
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${
                        isOn ? "translate-x-5" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </TemplateChrome>
  );
}
