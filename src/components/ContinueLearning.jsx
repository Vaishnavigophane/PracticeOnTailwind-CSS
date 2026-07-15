import courses from "../data/courses";
import CourseCard from "./CourseCard";

function ContinueLearning() {
  // Show only courses with "In Progress" status
  const inProgressCourses = courses.filter(
    (course) => course.status === "In Progress"
  );

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Continue Learning
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {inProgressCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default ContinueLearning;