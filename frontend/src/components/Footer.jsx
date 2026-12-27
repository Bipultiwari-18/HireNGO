import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const Footer = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubscribe = (e) => {
        e.preventDefault();

        if (!email.trim()) return;

        setMessage("Thanks for subscribing!");
        setEmail("");
    };

    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand Information */}
                    <div>
                        <h2 className="text-2xl font-bold text-white">
                            Hire<span className="text-green-500">NGO</span>
                        </h2>

                        <p className="mt-5 text-gray-400 leading-relaxed">
                            Connecting talented individuals with meaningful
                            opportunities in the social development sector.
                        </p>

                        <p className="mt-5 text-sm text-gray-500">
                            Making careers meaningful, creating impact together.
                        </p>
                    </div>

                    {/* Sitemap */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            <li>
                                <Link to="/" className="hover:text-green-400 transition">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="hover:text-green-400 transition">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/jobs" className="hover:text-green-400 transition">
                                    Jobs
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="hover:text-green-400 transition">
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link to="/terms" className="hover:text-green-400 transition">
                                    Terms of Service
                                </Link>
                            </li>

                            <li>
                                <Link to="/privacy" className="hover:text-green-400 transition">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Social Media */}

                    {/* Social Media */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5">
                            Follow Us
                        </h3>

                        <div className="flex gap-4">
                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition font-bold text-lg"
                            >
                                f
                            </a>

                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition font-bold text-lg"
                            >
                                ◎
                            </a>

                            <a
                                href="https://www.linkedin.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition font-bold text-lg"
                            >
                                in
                            </a>

                            <a
                                href="https://x.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="X"
                                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-green-600 transition font-bold text-lg"
                            >
                                𝕏
                            </a>
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-5">
                            Newsletter
                        </h3>

                        <p className="text-gray-400 mb-4">
                            Subscribe to receive updates and opportunities.
                        </p>

                        <form onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-green-500"
                            />

                            <button
                                type="submit"
                                className="w-full mt-3 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
                            >
                                Subscribe
                            </button>
                        </form>

                        {message && (
                            <p className="text-green-400 text-sm mt-3">
                                {message}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Copyright */}
            <div className="border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-500">
                    <p>
                        © {new Date().getFullYear()} HireNGO. All rights reserved.
                    </p>

                    <p className="flex items-center gap-1">
                        Made with <Heart size={14} className="text-red-500" /> for social impact.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
