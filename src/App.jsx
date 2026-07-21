import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Statistics from "./components/Statistics";
import ContinueLearning from "./components/ContinueLearning";
import CourseGrid from "./components/CourseGrid";
import Footer from "./components/Footer";
import CourseDetailsModal from "./components/CourseDetailsModal";

function App() {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activePage, setActivePage] = useState("home");

  function renderPage() {
    if (activePage === "courses") {
      return (
        <CourseGrid onViewDetails={setSelectedCourse} />
      );
    }

    if (activePage === "my-learning") {
      return (
        <>
          <ContinueLearning />
          <Statistics />
          <CourseGrid onViewDetails={setSelectedCourse} />
        </>
      );
    }

    if (activePage === "profile") {
      return (
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-xl bg-white p-8 shadow-md">
              <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-4xl font-bold text-blue-600">
                  S
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-gray-900">
                    Student Profile
                  </h2>
                  <p className="mt-2 text-gray-600">
                    Manage your learning progress, certificates, and active courses.
                  </p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-lg bg-blue-50 p-5">
                  <p className="text-sm font-medium text-blue-700">
                    Active Courses
                  </p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    4
                  </p>
                </div>

                <div className="rounded-lg bg-green-50 p-5">
                  <p className="text-sm font-medium text-green-700">
                    Completed
                  </p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    5
                  </p>
                </div>

                <div className="rounded-lg bg-purple-50 p-5">
                  <p className="text-sm font-medium text-purple-700">
                    Certificates
                  </p>
                  <p className="mt-2 text-3xl font-bold text-gray-900">
                    3
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    }

    return (
      <>
        <HeroSection onExplore={() => setActivePage("courses")} />
        <Statistics />
        <ContinueLearning />
        <CourseGrid onViewDetails={setSelectedCourse} />
      </>
    );
  }

  return (
    <>
      <Navbar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      {renderPage()}

      <Footer />

      <CourseDetailsModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
      />
    </>
  );
}

export default App;