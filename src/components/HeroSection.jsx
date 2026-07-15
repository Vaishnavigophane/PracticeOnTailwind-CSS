function HeroSection() {
  return (
    <section className="bg-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">

        {/* Left Side */}
        <div className="flex-1">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Welcome Back, Student!
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            Continue learning and achieve your goals with LearnSphere.
          </p>

          <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Explore Courses
          </button>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex justify-center">
          <img
            src="https://illustrations.popsy.co/amber/digital-nomad.svg"
            alt="Learning"
            className="w-full max-w-md"
          />
        </div>

      </div>
    </section>
  );
}

export default HeroSection;