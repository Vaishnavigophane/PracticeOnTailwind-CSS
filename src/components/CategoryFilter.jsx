const categories = [
  "All",
  "Development",
  "Cloud",
  "Design",
  "DevOps",
];

function CategoryFilter({ selectedCategory, setSelectedCategory }) {
  return (
    <div className="flex flex-wrap gap-3 mb-8">

      {categories.map((category) => (

        <button
          key={category}
          onClick={() => setSelectedCategory(category)}
          className={`px-5 py-2 rounded-full transition
            ${
              selectedCategory === category
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-blue-100"
            }`}
        >
          {category}
        </button>

      ))}

    </div>
  );
}

export default CategoryFilter;