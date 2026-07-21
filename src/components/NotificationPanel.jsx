import NotificationItem from "./NotificationItem";

function NotificationPanel({ notifications, onClose }) {
  return (
    <div className="absolute right-0 top-full z-40 mt-3 w-[calc(100vw-2rem)] max-w-sm rounded-xl border border-gray-200 bg-white p-4 shadow-xl md:w-96">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">
          Notifications
        </h2>

        <button
          onClick={onClose}
          className="rounded-full px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-gray-200"
        >
          Close
        </button>
      </div>

      <div className="max-h-80 space-y-2 overflow-y-auto overflow-x-hidden pr-1">
        {notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
          />
        ))}
      </div>

      <button className="mt-4 w-full rounded-lg bg-blue-600 py-2 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-800">
        View All Notifications
      </button>
    </div>
  );
}

export default NotificationPanel;