import { FaBookOpen, FaCheckCircle, FaClock, FaFire } from "react-icons/fa";

function HeroSection({ onExplore }) {
  return (
    <section className="bg-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex-1">
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Personalized learning dashboard
          </span>

          <h2 className="mt-5 text-4xl md:text-5xl font-bold text-gray-800">
            Welcome Back, Student!
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Track your progress, continue active courses, and stay consistent with your learning goals.
          </p>

          <button
            onClick={onExplore}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-800 transition"
          >
            Explore Courses
          </button>
        </div>

        <div className="flex-1 w-full">
          <div className="rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  This Week
                </p>
                <h3 className="mt-1 text-2xl font-bold text-gray-900">
                  Learning Progress
                </h3>
              </div>

              <div className="rounded-full bg-orange-100 p-3 text-orange-600">
                <FaFire />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-blue-50 p-4">
                <FaBookOpen className="text-blue-600" />
                <p className="mt-3 text-2xl font-bold text-gray-900">
                  12
                </p>
                <p className="text-sm text-gray-600">
                  Total Courses
                </p>
              </div>

              <div className="rounded-lg bg-green-50 p-4">
                <FaCheckCircle className="text-green-600" />
                <p className="mt-3 text-2xl font-bold text-gray-900">
                  5
                </p>
                <p className="text-sm text-gray-600">
                  Completed
                </p>
              </div>

              <div className="rounded-lg bg-yellow-50 p-4">
                <FaClock className="text-yellow-600" />
                <p className="mt-3 text-2xl font-bold text-gray-900">
                  4
                </p>
                <p className="text-sm text-gray-600">
                  In Progress
                </p>
              </div>

              <div className="rounded-lg bg-purple-50 p-4">
                <FaFire className="text-purple-600" />
                <p className="mt-3 text-2xl font-bold text-gray-900">
                  7 days
                </p>
                <p className="text-sm text-gray-600">
                  Study Streak
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between text-sm font-medium text-gray-700">
                <span>Weekly Goal</span>
                <span>70%</span>
              </div>

              <div className="mt-2 h-3 rounded-full bg-gray-200">
                <div className="h-3 w-[70%] rounded-full bg-blue-600" />
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-gray-50 p-4">
              <p className="text-sm font-semibold text-gray-900">
                Next recommended course
              </p>
              <p className="mt-1 text-sm text-gray-600">
                Continue Tailwind CSS Advanced Layouts to improve your responsive UI skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;