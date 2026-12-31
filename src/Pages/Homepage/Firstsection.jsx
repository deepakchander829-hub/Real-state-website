




const Firstsection = () => {
    return (
        <section className="w-full overflow-hidden bg-white">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-20">

                {/* LEFT CONTENT */}
                <div className="flex flex-col items-start">

                    <p className="mb-4 text-sm font-medium text-gray-600 sm:text-base">
                        More than <span className="font-bold text-blue-800">10M+</span>
                        {" "}houses available for sell & rent
                    </p>

                    <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-[64px]">
                        FIND YOUR NEXT
                        <br className="hidden sm:block" />
                        {" "}PERFECT{" "}
                        <span className="text-blue-800">PLACE</span>
                    </h1>

                    <p className="mt-5 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                        Discover your dream property from thousands of
                        verified homes. Find the perfect place to call home.
                    </p>

                    {/* BUTTONS */}
                    <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
                        <button className="w-full rounded-lg bg-teal-600 px-7 py-4 font-semibold text-white transition hover:bg-teal-700 sm:w-auto">
                            Explore More
                        </button>

                        <button className="w-full rounded-lg border-2 border-teal-600 px-7 py-4 font-semibold text-teal-600 transition hover:bg-teal-600 hover:text-white sm:w-auto">
                            View Properties
                        </button>
                    </div>

                    {/* MOBILE TRUST INFO */}
                    <div className="mt-8 flex flex-wrap items-center gap-6 sm:gap-8">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900">10k+</h3>
                            <p className="text-xs text-gray-500">Exclusive Agents</p>
                        </div>

                        <div className="h-10 w-px bg-gray-200"></div>

                        <div>
                            <h3 className="text-xl font-bold text-gray-900">50k+</h3>
                            <p className="text-xs text-gray-500">Happy Customers</p>
                        </div>
                    </div>
                </div>

                {/* RIGHT IMAGE */}
                <div className="relative mx-auto w-full max-w-xl lg:max-w-none">

                    {/* DOT DECORATION */}
                    <div className="absolute -right-3 -top-5 -z-0 hidden h-32 w-3/5 rounded-xl bg-[radial-gradient(#60a5fa_2px,transparent_2px)] [background-size:20px_20px] sm:block">
                    </div>

                    {/* IMAGE */}
                    <div className="relative z-10 h-[320px] overflow-hidden rounded-2xl sm:h-[420px] lg:h-[530px]">
                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                            alt="Modern luxury residential property"
                            className="h-full w-full object-cover"
                        />
                    </div>

                    {/* FLOATING STATISTICS CARD */}
                    <div className="absolute -bottom-5 right-2 z-20 w-[90%] max-w-[330px] rounded-xl bg-teal-700/90 p-4 text-white shadow-xl backdrop-blur-md sm:-bottom-7 sm:right-0 sm:p-6">

                        <div className="flex items-center gap-4">
                            <div className="rounded-lg bg-white px-4 py-3 text-xl font-bold text-blue-900">
                                10k+
                            </div>

                            <div>
                                <h3 className="font-bold">Exclusive</h3>
                                <p className="text-sm">Agents</p>
                            </div>
                        </div>

                        <p className="mt-4 text-xs sm:text-sm">
                            <span className="font-bold">+183,406</span>
                            {" "}Valuation Appointment
                        </p>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default Firstsection;
