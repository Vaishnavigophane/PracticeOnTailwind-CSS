const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  "In Progress": "bg-yellow-100 text-yellow-700",
  "Not Started": "bg-gray-100 text-gray-700",
};

function CourseCard({ course, onViewDetails }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-semibold text-blue-600">
            {course.category}
          </span>

          <span className="text-xs font-medium text-gray-500">
            {course.level}
          </span>
        </div>

        <h2 className="text-xl font-bold mt-2">
          {course.title}
        </h2>

        <p className="text-gray-600 mt-2 text-sm">
          {course.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-600">
          <span className="rounded-full bg-gray-100 px-3 py-1">
            {course.duration}
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1">
            {course.lessons} lessons
          </span>
        </div>

        <span
          className={`inline-block mt-4 px-3 py-1 rounded-full text-sm font-medium ${statusStyles[course.status]}`}
        >
          {course.status}
        </span>

        <div className="mt-4 flex justify-between text-sm font-medium text-gray-700">
          <span>Progress</span>
          <span>{course.progress}%</span>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div
            className="bg-blue-600 h-3 rounded-full"
            style={{ width: `${course.progress}%` }}
          />
        </div>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={course.link}
            target="_blank"
            rel="noreferrer"
            className="text-center bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-800 transition"
          >
            Continue Learning
          </a>

          <button
            onClick={() => onViewDetails(course)}
            className="border border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-100 transition"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default CourseCard;