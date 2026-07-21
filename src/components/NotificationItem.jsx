function NotificationItem({ notification }) {
  return (
    <button
      className={`w-full rounded-lg p-4 text-left transition hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-100 ${
        notification.unread ? "bg-blue-50" : "bg-white"
      }`}
    >
      <div className="flex gap-3">
        {notification.unread && (
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-gray-900">
              {notification.title}
            </h3>

            <span className="shrink-0 text-xs text-gray-500">
              {notification.time}
            </span>
          </div>

          <p className="mt-1 text-sm text-gray-600">
            {notification.message}
          </p>
        </div>
      </div>
    </button>
  );
}

export default NotificationItem;