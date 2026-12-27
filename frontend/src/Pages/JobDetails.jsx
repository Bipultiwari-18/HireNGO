
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, BriefcaseBusiness } from "lucide-react";

const JobDetails = () => {
    const { id } = useParams();

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchJob = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `http://localhost:5000/api/jobs/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to fetch job details");
                }

                setJob(data.job);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                Loading job details...
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex justify-center items-center text-red-600">
                {error}
            </div>
        );
    }
    const handleShare = async () => {
        try {
            if (navigator.share) {
                await navigator.share({
                    title: job.title,
                    text: `Check out this opportunity at ${job.organization?.name}`,
                    url: window.location.href,
                });
            } else {
                await navigator.clipboard.writeText(window.location.href);
                alert("Job link copied!");
            }
        } catch (error) {
            if (error.name !== "AbortError") {
                alert("Unable to share this job.");
            }
        }
    };

    const handleApply = () => {
        alert("Application feature will be available soon!");
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-sm">

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {job.cause}
                </span>

                <h1 className="text-3xl font-bold text-gray-900 mt-5">
                    {job.title}
                </h1>

                <h2 className="text-lg text-gray-600 mt-2">
                    {job.organization?.name}
                </h2>

                <div className="flex flex-wrap gap-6 mt-5 text-gray-500">
                    <span className="flex items-center gap-2">
                        <MapPin size={18} />
                        {job.city}
                    </span>

                    <span className="flex items-center gap-2">
                        <BriefcaseBusiness size={18} />
                        {job.jobType}
                    </span>
                </div>

                <hr className="my-8" />

                <h2 className="text-xl font-bold mb-3">
                    Job Description
                </h2>

                <p className="text-gray-600 leading-relaxed">
                    {job.description}
                </p>

                <h2 className="text-xl font-bold mt-8 mb-3">
                    Responsibilities
                </h2>

                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                    {job.responsibilities?.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>

                <h2 className="text-xl font-bold mt-8 mb-3">
                    Requirements
                </h2>

                <ul className="list-disc pl-6 space-y-2 text-gray-600">
                    {job.requirements?.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>

                <h2 className="text-xl font-bold mt-8 mb-3">
                    About the Organization
                </h2>

                <p className="text-gray-600 leading-relaxed">
                    {job.organization?.description}
                </p>

                {job.organization?.website && (
                    <a
                        href={job.organization.website}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block mt-3 text-green-700 hover:underline"
                    >
                        Organization Website
                    </a>
                )}
                <div className="flex flex-wrap gap-4 mt-10">

                    <button
                        onClick={handleApply}
                        className="bg-green-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-800 transition"
                    >
                        Apply Now
                    </button>

                    <button
                        onClick={handleShare}
                        className="border border-green-700 text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition"
                    >
                        Share Job
                    </button>

                </div>

            </div>
        </div>
    );
};

export default JobDetails;
