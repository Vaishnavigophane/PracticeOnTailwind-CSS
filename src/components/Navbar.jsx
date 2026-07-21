import { FaSearch, FaUserCircle, FaBars } from "react-icons/fa";
import NotificationButton from "./NotificationButton";

function Navbar({ activePage, onNavigate }) {
  const navLinkClass = (page) =>
    `transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded ${
      activePage === page
        ? "text-blue-600 font-semibold"
        : "text-gray-700 hover:text-blue-600"
    }`;

  return (
    <nav className="sticky top-0 z-30 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <button
          onClick={() => onNavigate("home")}
          className="text-2xl font-bold text-blue-600 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 rounded"
        >
          LearnSphere
        </button>

        <ul className="hidden md:flex items-center gap-8 font-medium">
          <li>
            <button
              onClick={() => onNavigate("home")}
              className={navLinkClass("home")}
            >
              Home
            </button>
          </li>

          <li>
            <button
              onClick={() => onNavigate("courses")}
              className={navLinkClass("courses")}
            >
              Explore Courses
            </button>
          </li>

          <li>
            <button
              onClick={() => onNavigate("my-learning")}
              className={navLinkClass("my-learning")}
            >
              My Learning
            </button>
          </li>

          <li>
            <button
              onClick={() => onNavigate("profile")}
              className={navLinkClass("profile")}
            >
              Profile
            </button>
          </li>
        </ul>

        <div className="hidden md:flex items-center gap-5 text-xl">
          <button
            onClick={() => onNavigate("courses")}
            className="rounded-full p-2 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-100"
          >
            <FaSearch />
            <span className="sr-only">Search courses</span>
          </button>

          <NotificationButton />

          <button
            onClick={() => onNavigate("profile")}
            className="rounded-full text-3xl text-blue-600 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:text-blue-800"
          >
            <FaUserCircle />
            <span className="sr-only">Open profile</span>
          </button>
        </div>

        <div className="md:hidden flex items-center gap-4 text-2xl">
          <NotificationButton />

          <button
            onClick={() => onNavigate("courses")}
            className="rounded-full p-2 text-gray-700 transition hover:bg-blue-50 hover:text-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:bg-blue-100"
          >
            <FaBars />
            <span className="sr-only">Open courses menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;