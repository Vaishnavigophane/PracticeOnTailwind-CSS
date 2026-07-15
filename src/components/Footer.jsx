import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">

      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="flex flex-col md:flex-row justify-between gap-10">

          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-bold text-blue-400">
              LearnSphere
            </h2>

            <p className="mt-3 text-gray-300 max-w-sm">
              LearnSphere is an online learning platform that helps
              students explore courses, track progress, and achieve
              their learning goals.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">
              <li className="hover:text-blue-400 cursor-pointer">
                Home
              </li>
              <li className="hover:text-blue-400 cursor-pointer">
                Explore Courses
              </li>
              <li className="hover:text-blue-400 cursor-pointer">
                My Learning
              </li>
              <li className="hover:text-blue-400 cursor-pointer">
                Profile
              </li>
            </ul>
          </div>

          {/* Social Icons */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Follow Us
            </h3>

            <div className="flex gap-5 text-2xl">

              <FaFacebook className="hover:text-blue-500 cursor-pointer transition" />

              <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />

              <FaLinkedin className="hover:text-blue-400 cursor-pointer transition" />

              <FaGithub className="hover:text-gray-400 cursor-pointer transition" />

            </div>
          </div>

        </div>

        {/* Copyright */}

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">

          © 2026 LearnSphere. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}

export default Footer;