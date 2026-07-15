import StatsCard from "./StatsCard";
import {
  FaBook,
  FaCheckCircle,
  FaSpinner,
  FaAward,
} from "react-icons/fa";

function Statistics() {
  return (
    <section className="py-16 bg-gray-100">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold text-center mb-10">
          Learning Statistics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <StatsCard
            icon={<FaBook className="text-blue-600 mx-auto" />}
            number="12"
            title="Total Courses"
          />

          <StatsCard
            icon={<FaCheckCircle className="text-green-600 mx-auto" />}
            number="5"
            title="Completed Courses"
          />

          <StatsCard
            icon={<FaSpinner className="text-yellow-500 mx-auto" />}
            number="4"
            title="In Progress"
          />

          <StatsCard
            icon={<FaAward className="text-purple-600 mx-auto" />}
            number="3"
            title="Certificates"
          />

        </div>

      </div>

    </section>
  );
}

export default Statistics;