import { useEffect } from "react";
import { FaTimes, FaClock, FaBookOpen, FaSignal, FaUser } from "react-icons/fa";

function CourseDetailsModal({ course, onClose }) {
  useEffect(() => {
    if (!course) return;

    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscape);
    document.body.classList.add("overflow-hidden");

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("overflow-hidden");
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4 py-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white p-2 text-gray-600 shadow hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-gray-200"
        >
          <FaTimes />
          <span className="sr-only">Close course details</span>
        </button>

        <div className="relative">
          <img
            src={course.image}
            alt={course.title}
            className="h-64 w-full object-cover"
          />

          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
            <p className="text-sm font-semibold text-blue-100">
              {course.category}
            </p>

            <h2 className="mt-1 pr-10 text-2xl font-bold text-white sm:text-3xl">
              {course.title}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg bg-gray-50 p-4">
              <FaClock className="text-blue-600" />
              <p className="mt-2 text-xs text-gray-500">Duration</p>
              <p className="font-semibold text-gray-900">{course.duration}</p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <FaBookOpen className="text-blue-600" />
              <p className="mt-2 text-xs text-gray-500">Lessons</p>
              <p className="font-semibold text-gray-900">{course.lessons}</p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <FaSignal className="text-blue-600" />
              <p className="mt-2 text-xs text-gray-500">Level</p>
              <p className="font-semibold text-gray-900">{course.level}</p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <FaUser className="text-blue-600" />
              <p className="mt-2 text-xs text-gray-500">Instructor</p>
              <p className="font-semibold text-gray-900">{course.instructor}</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-blue-50 px-3 py-1 font-medium text-blue-700">
              Category: {course.category}
            </span>

            <span className="rounded-full bg-gray-100 px-3 py-1 font-medium text-gray-700">
              Status: {course.status}
            </span>
          </div>

          <p className="mt-5 leading-7 text-gray-600">
            {course.description}
          </p>

          <div className="mt-6">
            <div className="flex justify-between text-sm font-medium text-gray-700">
              <span>Course Progress</span>
              <span>{course.progress}%</span>
            </div>

            <div className="mt-2 h-3 rounded-full bg-gray-200">
              <div
                className="h-3 rounded-full bg-blue-600"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={course.link}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg bg-blue-600 px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-800"
            >
              Continue Learning
            </a>

            <button
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDetailsModal;