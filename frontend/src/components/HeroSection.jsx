
import { useState } from "react";
import { Search } from "lucide-react";

const HeroSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Education",
    "Healthcare",
    "Environment",
    "Community Development",
    "Fundraising",
  ];

  return (
    <section className="bg-green-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
          Find Meaningful Work.
          <br />
          <span className="text-green-700">
            Make a Difference.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
          Discover opportunities with NGOs, non-profits and
          social organizations. Build your career while
          creating a positive impact on society.
        </p>

        {/* Search Box */}
        <div className="mt-10 max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row bg-white rounded-xl shadow-lg p-2 gap-2">

            <div className="flex items-center flex-1 px-3">
              <Search className="text-gray-400" size={22} />

              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jobs, skills or organizations..."
                className="w-full p-3 outline-none text-gray-700"
              />
            </div>

            <button
              type="button"
              className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              Search Jobs
            </button>

          </div>
        </div>

        {/* Category Quick Filters */}
        <div className="mt-10">
          <p className="text-gray-600 font-medium mb-4">
            Explore by Category
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full border text-sm font-medium transition ${
                  selectedCategory === category
                    ? "bg-green-700 text-white border-green-700"
                    : "bg-white text-gray-700 border-gray-200 hover:border-green-600 hover:text-green-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
