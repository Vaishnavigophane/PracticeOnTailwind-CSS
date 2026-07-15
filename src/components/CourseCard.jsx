const statusStyles = {
  Completed: "bg-green-100 text-green-700",
  "In Progress": "bg-yellow-100 text-yellow-700",
  "Not Started": "bg-gray-100 text-gray-700",
};

function CourseCard({ course }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

      {/* Course Image */}
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        {/* Category */}
        <span className="text-sm font-semibold text-blue-600">
          {course.category}
        </span>

        {/* Title */}
        <h2 className="text-xl font-bold mt-2">
          {course.title}
        </h2>

        {/* Description */}
        <p className="text-gray-600 mt-2 text-sm">
          {course.description}
        </p>

        {/* Status */}
        <span
          className={`inline-block mt-4 px-3 py-1 rounded-full text-sm font-medium ${statusStyles[course.status]}`}
        >
          {course.status}
        </span>

        {/* Progress */}
        <div className="mt-4 flex justify-between">
          <span>Progress</span>
          <span>{course.progress}%</span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div
            className="bg-blue-600 h-3 rounded-full"
            style={{ width: `${course.progress}%` }}
          ></div>
        </div>

        {/* Button */}
        <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Continue Learning
        </button>

      </div>
    </div>
  );
}

export default CourseCard;