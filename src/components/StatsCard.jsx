function StatsCard({ icon, number, title }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center">

      <div className="text-4xl mb-3">
        {icon}
      </div>

      <h2 className="text-3xl font-bold text-blue-600">
        {number}
      </h2>

      <p className="text-gray-600 mt-2">
        {title}
      </p>

    </div>
  );
}

export default StatsCard;