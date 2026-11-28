"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Calendar,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  List,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { TemplateBackButton } from "@/components/templates/template-back-button";

import {
  DAYS,
  INITIAL_EVENTS,
  MONTH_LABEL,
  TEMPLATE_BASE,
  TODAY_DAY,
  miniCalendarDays,
} from "../_data";

export type TemplateRouteKey = "schedule" | "calendar" | "agenda" | "event";

type NavKey = Exclude<TemplateRouteKey, "event">;

const NAV_ITEMS: Array<{ key: NavKey; label: string; href: string; icon: typeof Calendar }> = [
  { key: "schedule", label: "Schedule", href: TEMPLATE_BASE, icon: Calendar },
  { key: "calendar", label: "Month", href: `${TEMPLATE_BASE}/calendar`, icon: CalendarDays },
  { key: "agenda", label: "Agenda", href: `${TEMPLATE_BASE}/agenda`, icon: List },
];

interface CalendarShellValue {
  selectedDay: number;
  setSelectedDay: (day: number) => void;
  openSidebar: () => void;
}

const CalendarShellContext = createContext<CalendarShellValue | null>(null);

export function useCalendarShell(): CalendarShellValue {
  const shell = useContext(CalendarShellContext);
  if (!shell) {
    throw new Error("useCalendarShell must be used inside TemplateChrome");
  }
  return shell;
}

export function SidebarToggle() {
  const { openSidebar } = useCalendarShell();
  return (
    <button
      type="button"
      onClick={openSidebar}
      className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
      aria-label="Open sidebar"
    >
      <Menu className="w-5 h-5" />
    </button>
  );
}

function SidebarContent({
  active,
  selectedDay,
  onSelectDay,
}: {
  active: TemplateRouteKey;
  selectedDay: number;
  onSelectDay: (day: number) => void;
}) {
  const router = useRouter();

  const handleSelectDay = (day: number) => {
    onSelectDay(day);
    if (active === "agenda" || active === "event") {
      router.push(`${TEMPLATE_BASE}/calendar`);
    }
  };

  return (
    <div className="flex-1 flex flex-col p-4">
      <nav aria-label="Calendar sections" className="space-y-1 mb-6">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            aria-current={active === item.key ? "page" : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors no-underline ${
              active === item.key
                ? "bg-blue-50 text-blue-700 font-medium"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="font-semibold text-sm text-gray-900">{MONTH_LABEL}</span>
          <div className="flex gap-1">
            <button type="button" className="p-1 hover:bg-gray-100 rounded" aria-label="Previous month">
              <ChevronLeft className="w-3.5 h-3.5 text-gray-400" />
            </button>
            <button type="button" className="p-1 hover:bg-gray-100 rounded" aria-label="Next month">
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-0.5 text-center">
          {DAYS.map((d) => (
            <div key={d} className="text-[10px] font-medium text-gray-400 py-1">{d}</div>
          ))}
          {miniCalendarDays.map((d, i) => (
            <button
              key={i}
              type="button"
              onClick={() => d.current && handleSelectDay(d.day)}
              disabled={!d.current}
              className={`text-xs py-1.5 rounded-lg relative transition-colors ${
                d.current && d.day === selectedDay ? "bg-blue-600 text-white font-bold"
                  : d.current && d.day === TODAY_DAY ? "bg-blue-50 text-blue-600 font-semibold"
                  : d.current ? "text-gray-700 hover:bg-gray-100" : "text-gray-300"
              }`}
            >
              {d.day}
              {d.current && INITIAL_EVENTS.some((event) => event.day === d.day) && d.day !== selectedDay && (
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">My Calendars</h3>
        <div className="space-y-2">
          {[
            { name: "Personal", color: "bg-blue-500" },
            { name: "Work", color: "bg-purple-500" },
            { name: "Team Events", color: "bg-green-500" },
            { name: "Reminders", color: "bg-orange-500" },
          ].map((cal) => (
            <label key={cal.name} className="flex items-center gap-2.5 text-sm cursor-pointer">
              <span className={`w-3 h-3 rounded ${cal.color}`} />
              <span className="text-gray-700">{cal.name}</span>
            </label>
          ))}
        </div>
      </div>

      <nav aria-label="Workspace" className="mt-auto space-y-1 pt-4 border-t border-gray-100">
        {[
          { icon: Settings, label: "Settings" },
          { icon: Bell, label: "Notifications" },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export function TemplateChrome({
  active,
  children,
}: {
  active: TemplateRouteKey;
  children: ReactNode;
}) {
  const [selectedDay, setSelectedDay] = useState(TODAY_DAY);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const shell = useMemo<CalendarShellValue>(
    () => ({
      selectedDay,
      setSelectedDay,
      openSidebar: () => setSidebarOpen(true),
    }),
    [selectedDay],
  );

  return (
    <CalendarShellContext.Provider value={shell}>
      <div className="min-h-screen bg-gray-50 flex">
        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/40"
              role="presentation"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white shadow-xl overflow-y-auto">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <span className="font-bold">Calendar</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
              <SidebarContent
                active={active}
                selectedDay={selectedDay}
                onSelectDay={(day) => {
                  setSelectedDay(day);
                  setSidebarOpen(false);
                }}
              />
            </aside>
          </div>
        )}

        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex w-72 xl:w-80 shrink-0 bg-white border-r border-gray-200 flex-col sticky top-0 h-screen overflow-y-auto">
          <div className="p-5 border-b border-gray-100">
            <Link href={TEMPLATE_BASE} className="flex items-center gap-2 no-underline">
              <Calendar className="w-5 h-5 text-blue-600" />
              <span className="text-lg font-bold text-gray-900">CalendarKit</span>
            </Link>
          </div>
          <SidebarContent
            active={active}
            selectedDay={selectedDay}
            onSelectDay={setSelectedDay}
          />
        </aside>

        {/* Main */}
        <main className="flex-1 min-w-0 flex flex-col">{children}</main>

        <TemplateBackButton variant="modern" />
      </div>
    </CalendarShellContext.Provider>
  );
}
