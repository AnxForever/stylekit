"use client";

import { Bell, Check, Heart, MessageCircle, Repeat2, UserPlus } from "lucide-react";

import { Avatar } from "../_components/avatar";
import { TemplateChrome, useSocialShell } from "../_components/template-chrome";
import type { Notification } from "../_data";

function notificationIcon(type: Notification["type"]) {
  switch (type) {
    case "like":
      return { icon: Heart, color: "text-pink-500", bg: "bg-pink-50" };
    case "follow":
      return { icon: UserPlus, color: "text-blue-500", bg: "bg-blue-50" };
    case "repost":
      return { icon: Repeat2, color: "text-green-500", bg: "bg-green-50" };
    case "mention":
      return { icon: MessageCircle, color: "text-blue-500", bg: "bg-blue-50" };
  }
}

function NotificationsContent() {
  const { notifications, unreadCount, markAllRead, markRead } = useSocialShell();

  return (
    <>
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <h1 className="text-xl font-bold">Notifications</h1>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="text-sm text-blue-500 hover:text-blue-600 font-medium flex items-center gap-1"
          >
            <Check className="w-4 h-4" />
            Mark all read
          </button>
        )}
      </div>
      {notifications.length === 0 ? (
        <div className="px-4 py-16 text-center">
          <Bell className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No notifications yet</p>
          <p className="text-gray-400 text-sm mt-1">
            When someone interacts with your posts, you will see it here.
          </p>
        </div>
      ) : (
        <div>
          {notifications.map((notification) => {
            const iconInfo = notificationIcon(notification.type);
            const IconComponent = iconInfo.icon;
            return (
              <button
                key={notification.id}
                onClick={() => markRead(notification.id)}
                className={`w-full text-left flex gap-3 px-4 py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
                  !notification.read ? "bg-blue-50/30" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full ${iconInfo.bg} ${iconInfo.color} flex items-center justify-center shrink-0`}
                >
                  <IconComponent
                    className="w-4 h-4"
                    fill={notification.type === "like" ? "currentColor" : "none"}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2">
                    <Avatar initials={notification.avatar} className="w-8 h-8 text-xs" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[15px]">
                        <span className="font-bold">{notification.user}</span>{" "}
                        <span className="text-gray-600">{notification.content}</span>
                      </p>
                      {notification.postPreview && (
                        <p className="text-sm text-gray-400 mt-1 line-clamp-2">
                          {notification.postPreview}
                        </p>
                      )}
                      <span className="text-xs text-gray-400 mt-1 block">
                        {notification.time} ago
                      </span>
                    </div>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0 mt-2" />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </>
  );
}

export default function NotificationsPage() {
  return (
    <TemplateChrome active="notifications">
      <NotificationsContent />
    </TemplateChrome>
  );
}
