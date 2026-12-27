import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, MapPin, Search } from "lucide-react";

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const [filters, setFilters] = useState({
        cause: "",
        city: "",
        jobType: "",
    });

    const [appliedFilters, setAppliedFilters] = useState({
        cause: "",
        city: "",
        jobType: "",
    });

    // Fetch jobs from backend API
    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                setError("");

                const queryParams = new URLSearchParams({
                    page: page.toString(),
                    limit: "6",
                });

                Object.entries(appliedFilters).forEach(([key, value]) => {
                    if (value) {
                        queryParams.append(key, value);
                    }
                });

                const response = await fetch(
                    `http://localhost:5000/api/jobs?${queryParams}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch jobs");
                }

                const data = await response.json();

                setJobs(data.jobs || []);
                setTotalPages(data.totalPages || 0);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchJobs();
    }, [page, appliedFilters]);

    // Handle filter changes
    const handleFilterChange = (e) => {
        const { name, value } = e.target;

        setFilters((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Apply filters
    const handleFilterSubmit = (e) => {
        e.preventDefault();
        setPage(1);
        setAppliedFilters({ ...filters });
    };

    // Reset filters
    const handleReset = () => {
        const emptyFilters = {
            cause: "",
            city: "",
            jobType: "",
        };

        setFilters(emptyFilters);
        setAppliedFilters(emptyFilters);
        setPage(1);
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">

            {/* Page Heading */}
            <div className="max-w-7xl mx-auto mb-10">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Explore Opportunities
                </h1>

                <p className="text-gray-600 mt-3">
                    Find meaningful careers and make a difference with HireNGO.
                </p>
            </div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* Filter Sidebar */}
                <aside className="bg-white p-6 rounded-xl shadow-sm h-fit">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">
                        Filter Jobs
                    </h2>

                    <form onSubmit={handleFilterSubmit} className="space-y-5">

                        {/* Cause Filter */}
                        <div>
                            <label className="block font-medium text-gray-700 mb-2">
                                Cause
                            </label>

                            <select
                                name="cause"
                                value={filters.cause}
                                onChange={handleFilterChange}
                                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-green-600"
                            >
                                <option value="">All Causes</option>
                                <option value="Education">Education</option>
                                <option value="Healthcare">Healthcare</option>
                                <option value="Environment">Environment</option>
                                <option value="Community Development">
                                    Community Development
                                </option>
                                <option value="Fundraising">Fundraising</option>
                            </select>
                        </div>

                        {/* City Filter */}
                        <div>
                            <label className="block font-medium text-gray-700 mb-2">
                                City
                            </label>

                            <input
                                type="text"
                                name="city"
                                value={filters.city}
                                onChange={handleFilterChange}
                                placeholder="Enter city"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-green-600"
                            />
                        </div>

                        {/* Job Type Filter */}
                        <div>
                            <label className="block font-medium text-gray-700 mb-2">
                                Job Type
                            </label>

                            <select
                                name="jobType"
                                value={filters.jobType}
                                onChange={handleFilterChange}
                                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-green-600"
                            >
                                <option value="">All Types</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Internship">Internship</option>
                                <option value="Volunteer">Volunteer</option>
                                <option value="Contract">Contract</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition flex items-center justify-center gap-2"
                        >
                            <Search size={18} />
                            Apply Filters
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-100 transition"
                        >
                            Reset Filters
                        </button>

                    </form>
                </aside>

                {/* Job Listings */}
                <div className="lg:col-span-3">

                    {loading && (
                        <p className="text-center text-gray-600 py-10">
                            Loading opportunities...
                        </p>
                    )}

                    {error && (
                        <p className="text-center text-red-600 py-10">
                            {error}
                        </p>
                    )}

                    {!loading && !error && jobs.length === 0 && (
                        <div className="bg-white rounded-xl p-10 text-center shadow-sm">
                            <BriefcaseBusiness
                                size={40}
                                className="mx-auto text-gray-400"
                            />

                            <h2 className="text-xl font-bold text-gray-800 mt-4">
                                No Jobs Found
                            </h2>

                            <p className="text-gray-500 mt-2">
                                Try changing your filters or check back later.
                            </p>
                        </div>
                    )}

                    {!loading && !error && jobs.length > 0 && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                {jobs.map((job) => (
                                    <div
                                        key={job._id}
                                        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition"
                                    >
                                        <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-3 py-1 rounded-full">
                                            {job.cause}
                                        </span>

                                        <h2 className="text-xl font-bold text-gray-900 mt-4">
                                            {job.title}
                                        </h2>

                                        <p className="text-gray-600 mt-2">
                                            {job.organization?.name}
                                        </p>

                                        <div className="flex flex-wrap gap-4 mt-5 text-sm text-gray-500">

                                            <span className="flex items-center gap-1">
                                                <MapPin size={16} />
                                                {job.city}
                                            </span>

                                            <span className="flex items-center gap-1">
                                                <BriefcaseBusiness size={16} />
                                                {job.jobType}
                                            </span>

                                        </div>

                                        <p className="text-gray-600 mt-5 leading-relaxed line-clamp-3">
                                            {job.description}
                                        </p>
                                        <Link
                                            to={`/jobs/${job._id}`}
                                            className="inline-block mt-5 text-green-700 font-semibold hover:text-green-900"
                                        >
                                            View Details →
                                        </Link>
                                    </div>
                                ))}

                            </div>

                            {/* Pagination */}
                            <div className="flex justify-center items-center gap-5 mt-10">

                                <button
                                    onClick={() => setPage((prev) => prev - 1)}
                                    disabled={page <= 1}
                                    className="px-5 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-100"
                                >
                                    Previous
                                </button>

                                <span className="font-medium text-gray-700">
                                    Page {page} of {totalPages}
                                </span>

                                <button
                                    onClick={() => setPage((prev) => prev + 1)}
                                    disabled={page >= totalPages}
                                    className="px-5 py-2 rounded-lg border border-gray-300 disabled:opacity-40 hover:bg-gray-100"
                                >
                                    Next
                                </button>

                            </div>
                        </>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Jobs;
