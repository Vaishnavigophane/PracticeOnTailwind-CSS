import { useState } from "react";
import { FaBell } from "react-icons/fa";
import notifications from "../data/notifications";
import NotificationPanel from "./NotificationPanel";

function NotificationButton() {
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(
    (notification) => notification.unread
  ).length;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((current) => !current)}
        className="relative rounded-full p-2 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-100"
      >
        <FaBell />
        <span className="sr-only">Open notifications</span>

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <NotificationPanel
          notifications={notifications}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}

export default NotificationButton;