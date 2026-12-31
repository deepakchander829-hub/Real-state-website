



import {
    CalendarDays,
    Award,
    Users,
    House,
} from "lucide-react";

const stats = [
    {
        number: "8+",
        label: "Years Experience",
        Icon: CalendarDays,
    },
    {
        number: "350+",
        label: "Expert Researchers",
        Icon: Award,
    },
    {
        number: "10K+",
        label: "Real Estate Agents",
        Icon: Users,
    },
    {
        number: "2,5K+",
        label: "Listing for Sale",
        Icon: House,
    },
];

function AboutSection() {
    return (
        <section className="bg-black px-4 py-12 sm:px-8 lg:px-12 lg:py-20">

            <div className="relative mx-auto max-w-7xl">

                {/* MAIN CONTAINER */}
                <div className="relative grid grid-cols-1 overflow-hidden rounded-2xl bg-[#F2F2F2] lg:min-h-[600px] lg:grid-cols-2 lg:overflow-visible">

                    {/* IMAGE SECTION */}
                    <div className="relative order-1 h-56 w-full sm:h-80 lg:order-2 lg:h-full lg:min-h-[600px]">

                        <img
                            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
                            alt="Modern luxury residential building"
                            className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                        />

                    </div>

                    {/* CONTENT SECTION */}
                    <div className="relative order-2 flex flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 lg:order-1 lg:px-10 lg:py-12">

                        <p className="text-xs font-bold uppercase tracking-wider text-gray-500 sm:text-sm">
                            Who We Are?
                        </p>

                        <h2 className="mt-3 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-[42px]">
                            The Experts In Property
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                            We are a leading company in the real estate sector,
                            specializing in providing a wide range of services
                            and solutions to meet the needs of buying, renting,
                            and managing real estate assets. With experience
                            and dedication, we are committed to helping you
                            find the perfect property.
                        </p>

                        {/* STATISTICS GRID */}
                        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5">

                            {stats.map(({ number, label, Icon }) => (

                                <div
                                    key={label}
                                    className="flex min-w-0 items-center gap-2 rounded-xl border border-gray-100 bg-white p-3 shadow-sm sm:gap-3 sm:p-4"
                                >

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 sm:h-12 sm:w-12">

                                        <Icon
                                            size={23}
                                            strokeWidth={1.7}
                                            className="text-blue-900"
                                        />

                                    </div>

                                    <div className="min-w-0">

                                        <h3 className="text-lg font-bold text-gray-900 sm:text-xl">
                                            {number}
                                        </h3>

                                        <p className="text-[10px] leading-4 text-gray-500 sm:text-sm">
                                            {label}
                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                        {/* BUTTON */}
                        <button className="mt-7 w-full rounded-lg bg-blue-900 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800 sm:w-fit">
                            Explore More
                        </button>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default AboutSection;
