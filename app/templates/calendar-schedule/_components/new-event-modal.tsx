"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";

import {
  DAYS_FULL,
  EVENT_COLORS,
  type NewEventFormData,
} from "../_data";

export function NewEventModal({
  onClose,
  onSave,
  initialDay,
}: {
  onClose: () => void;
  onSave: (data: NewEventFormData) => void;
  initialDay: number;
}) {
  const [form, setForm] = useState<NewEventFormData>({
    title: "", day: String(initialDay), time: "9:00 AM",
    duration: "30m", color: "bg-blue-500", location: "",
  });

  const updateField = <K extends keyof NewEventFormData>(key: K, value: NewEventFormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    if (!form.title.trim()) return;
    onSave(form);
  };

  const timeOptions = useMemo(() => {
    const opts: string[] = [];
    for (let h = 8; h <= 18; h++) {
      const period = h < 12 ? "AM" : "PM";
      const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
      opts.push(`${h12}:00 ${period}`, `${h12}:30 ${period}`);
    }
    return opts;
  }, []);

  const durationOptions = ["15m", "30m", "45m", "1h", "1.5h", "2h", "3h"];
  const inputCls = "w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" role="presentation" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">New Event</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors" aria-label="Close modal">
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
            <input type="text" value={form.title} onChange={(e) => updateField("title", e.target.value)}
              placeholder="Event title" className={inputCls} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date (February 2026)</label>
            <select value={form.day} onChange={(e) => updateField("day", e.target.value)} className={`${inputCls} bg-white`}>
              {Array.from({ length: 28 }, (_, i) => i + 1).map((d) => (
                <option key={d} value={String(d)}>
                  February {d}, 2026 ({DAYS_FULL[new Date(2026, 1, d).getDay()]})
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
              <select value={form.time} onChange={(e) => updateField("time", e.target.value)} className={`${inputCls} bg-white`}>
                {timeOptions.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
              <select value={form.duration} onChange={(e) => updateField("duration", e.target.value)} className={`${inputCls} bg-white`}>
                {durationOptions.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <input type="text" value={form.location} onChange={(e) => updateField("location", e.target.value)}
              placeholder="Room, Zoom link, etc." className={inputCls} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Color</label>
            <div className="flex flex-wrap gap-2">
              {EVENT_COLORS.map((c) => (
                <button key={c} onClick={() => updateField("color", c)} aria-label={`Select color ${c}`}
                  className={`w-7 h-7 rounded-full ${c} transition-all ${form.color === c ? "ring-2 ring-offset-2 ring-blue-500 scale-110" : "hover:scale-105"}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} disabled={!form.title.trim()}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
            Create Event
          </button>
        </div>
      </div>
    </div>
  );
}
