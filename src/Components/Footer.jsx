

import React from "react";

const Footer = () => {
    return (
        <footer className="bg-[#e0e0e0] pt-10 pb-8 px-4 sm:px-6 md:px-12 lg:px-16 font-sans text-[#555555]">
            <div className="max-w-7xl mx-auto">

                {/* Top Footer Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-10">

                    {/* Column 1: Logo & Contact Info */}
                    <div className="lg:col-span-4 space-y-4">
                        {/* Logo */}
                        <div className="flex items-center gap-2.5">
                            <svg
                                className="w-8 h-8 sm:w-9 sm:h-9 text-[#1a4382]"
                                viewBox="0 0 40 40"
                                fill="currentColor"
                            >
                                <path d="M12 32V16l-6 4v12h6zm2 0h8V8l-8 5v19zm10 0h6V18l-6-3v17zm8 0h4V22l-4-2v12z" />
                            </svg>
                            <span className="text-xl font-bold text-[#1a4382]">RealPro</span>
                        </div>

                        {/* Contact Details */}
                        <div className="space-y-3 text-sm text-[#666666]">
                            <div className="flex items-start gap-3">
                                <svg
                                    className="w-4 h-4 mt-0.5 shrink-0 text-[#777777]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"
                                    />
                                    <circle cx="12" cy="11" r="2.2" />
                                </svg>
                                <p className="leading-relaxed">
                                    3755 St SE Salem, Corner with Sunny Boulevard,
                                    <br className="hidden sm:inline" /> 37557, Australia
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <svg
                                    className="w-4 h-4 shrink-0 text-[#777777]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M3 5.5A2.5 2.5 0 015.5 3h2.1a1.5 1.5 0 011.46 1.15l.65 2.6a1.5 1.5 0 01-.41 1.44l-1.35 1.35a12.05 12.05 0 005.51 5.51l1.35-1.35a1.5 1.5 0 011.44-.41l2.6.65A1.5 1.5 0 0121 16.4v2.1a2.5 2.5 0 01-2.5 2.5h-1C9.5 21 3 14.5 3 6.5v-1z"
                                    />
                                </svg>
                                <span>(305) 555-4446</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <svg
                                    className="w-4 h-4 shrink-0 text-[#777777]"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    viewBox="0 0 24 24"
                                >
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7l9 6 9-6" />
                                </svg>
                                <span className="break-all">Youremail@gmail.com</span>
                            </div>
                        </div>

                        {/* Social Icons */}
                        <div className="flex items-center gap-2.5 pt-2">
                            <a
                                href="#"
                                className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm hover:opacity-80 transition"
                            >
                                <svg className="w-4 h-4 text-[#1da1f2]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9A12.14 12.14 0 013 4.79a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.59 8.59 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0024 6.5a8.5 8.5 0 01-1.54.5z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm hover:opacity-80 transition"
                            >
                                <svg className="w-4 h-4 text-[#3b5998]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M13.5 22v-8.5h2.8l.42-3.3h-3.22V8.1c0-.95.26-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.33v2.45H7.3v3.3h2.82V22h3.38z" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm hover:opacity-80 transition"
                            >
                                <svg className="w-4 h-4 text-[#e1306c]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <rect x="3" y="3" width="18" height="18" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                                </svg>
                            </a>
                            <a
                                href="#"
                                className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm hover:opacity-80 transition"
                            >
                                <svg className="w-4 h-4 text-[#ff0000]" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M21.58 7.19a2.75 2.75 0 00-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 002.42 7.19 28.7 28.7 0 002 12a28.7 28.7 0 00.42 4.81 2.75 2.75 0 001.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 001.94-1.95A28.7 28.7 0 0022 12a28.7 28.7 0 00-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Links Wrapper: Mobile me 2 columns, Desktop me 3 columns */}
                    <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
                        {/* Explore */}
                        <div>
                            <h3 className="text-base sm:text-[17px] font-bold text-[#1a1a1a] mb-3.5 sm:mb-5">
                                Explore
                            </h3>
                            <ul className="space-y-2.5 sm:space-y-3 text-sm text-[#666666]">
                                <li><a href="#" className="hover:text-[#1a4382] transition">About Us</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Our Projects</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Pricing</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Testimonial</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Appointment</a></li>
                            </ul>
                        </div>

                        {/* Links */}
                        <div>
                            <h3 className="text-base sm:text-[17px] font-bold text-[#1a1a1a] mb-3.5 sm:mb-5">
                                Links
                            </h3>
                            <ul className="space-y-2.5 sm:space-y-3 text-sm text-[#666666]">
                                <li><a href="#" className="hover:text-[#1a4382] transition">Services</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Contact</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Home Buying</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Home Selling</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Real Estate</a></li>
                            </ul>
                        </div>

                        {/* T&C */}
                        <div className="col-span-2 sm:col-span-1 pt-2 sm:pt-0">
                            <h3 className="text-base sm:text-[17px] font-bold text-[#1a1a1a] mb-3.5 sm:mb-5">
                                T&amp;C
                            </h3>
                            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2.5 gap-x-4 sm:gap-y-3 text-sm text-[#666666]">
                                <li><a href="#" className="hover:text-[#1a4382] transition">Property on sale</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">About Us</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Our Team</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Terms of use</a></li>
                                <li><a href="#" className="hover:text-[#1a4382] transition">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Column 5: Subscribe */}
                    <div className="lg:col-span-3 pt-2 lg:pt-0">
                        <h3 className="text-base sm:text-[17px] font-bold text-[#1a1a1a] mb-3 sm:mb-5">
                            Subscribe
                        </h3>
                        <p className="text-sm text-[#666666] leading-relaxed mb-4 sm:mb-5">
                            Sign Up for Our Newsletter to get Latest Updates and Offers
                        </p>
                        <div className="flex items-stretch max-w-md">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full min-w-0 px-3.5 sm:px-4 py-2.5 text-sm bg-white rounded-l-md outline-none text-[#333333] placeholder-[#777777]"
                            />
                            <button
                                type="button"
                                className="px-4 sm:px-5 py-2.5 bg-[#1e4382] text-white text-sm font-medium rounded-r-md hover:bg-[#163466] transition shrink-0"
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom White Bar */}
                <div className="bg-white rounded-xl px-4 sm:px-6 py-4 flex flex-col-reverse sm:flex-row items-center justify-between gap-4 shadow-sm">
                    {/* Bottom Social Icons */}
                    <div className="flex items-center gap-3">
                        <a
                            href="#"
                            className="w-8 h-8 rounded-lg bg-[#f5f6f8] flex items-center justify-center hover:bg-gray-200 transition"
                        >
                            <svg className="w-4 h-4 text-[#1da1f2]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.38 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.29 3.9A12.14 12.14 0 013 4.79a4.28 4.28 0 001.32 5.71 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.59 8.59 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0024 6.5a8.5 8.5 0 01-1.54.5z" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="w-8 h-8 rounded-lg bg-[#f5f6f8] flex items-center justify-center hover:bg-gray-200 transition"
                        >
                            <svg className="w-4 h-4 text-[#3b5998]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M13.5 22v-8.5h2.8l.42-3.3h-3.22V8.1c0-.95.26-1.6 1.63-1.6h1.74V3.55c-.3-.04-1.33-.13-2.53-.13-2.5 0-4.22 1.53-4.22 4.33v2.45H7.3v3.3h2.82V22h3.38z" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="w-8 h-8 rounded-lg bg-[#f5f6f8] flex items-center justify-center hover:bg-gray-200 transition"
                        >
                            <svg className="w-4 h-4 text-[#e1306c]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <rect x="3" y="3" width="18" height="18" rx="5" />
                                <circle cx="12" cy="12" r="4" />
                                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                            </svg>
                        </a>
                        <a
                            href="#"
                            className="w-8 h-8 rounded-lg bg-[#f5f6f8] flex items-center justify-center hover:bg-gray-200 transition"
                        >
                            <svg className="w-4 h-4 text-[#ff0000]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M21.58 7.19a2.75 2.75 0 00-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 002.42 7.19 28.7 28.7 0 002 12a28.7 28.7 0 00.42 4.81 2.75 2.75 0 001.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 001.94-1.95A28.7 28.7 0 0022 12a28.7 28.7 0 00-.42-4.81zM10 15.1V8.9l5.2 3.1L10 15.1z" />
                            </svg>
                        </a>
                    </div>

                    {/* Bottom Nav Links */}
                    <nav className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 sm:gap-6 text-xs sm:text-sm font-semibold text-[#1a4382]">
                        <a href="#" className="hover:underline">Home</a>
                        <a href="#" className="hover:underline">Listings</a>
                        <a href="#" className="hover:underline">Pages</a>
                        <a href="#" className="hover:underline">Shop</a>
                        <a href="#" className="hover:underline">Blog</a>
                        <a href="#" className="hover:underline">Contact</a>
                    </nav>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
