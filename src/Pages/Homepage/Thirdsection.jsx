


import { KeyRound, HousePlus, House, ArrowUpRight } from "lucide-react";

const services = [
    {
        title: "Rent A Property",
        description: "Find a home that matches your lifestyle and budget.",
        Icon: KeyRound,
    },
    {
        title: "Sell A Property",
        description: "Get the right value for your property with ease.",
        Icon: HousePlus,
    },
    {
        title: "Buy A Property",
        description: "Explore beautiful properties and find your dream home.",
        Icon: House,
    },
];

function PropertyServices() {
    return (
        <section className="bg-black px-4 py-14 sm:px-8 lg:px-12">

            <div className="mx-auto max-w-7xl">

                <div className="mb-8">
                    <p className="text-sm font-semibold uppercase tracking-widest text-teal-500">
                        Our Services
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
                        Explore What We Offer
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">

                    {services.map(({ title, description, Icon }, index) => (
                        <div
                            key={title}
                            className={`group flex items-center gap-4 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6 lg:flex-col lg:items-start lg:gap-6 lg:p-8 ${index === 1
                                ? "border-teal-600 bg-teal-50"
                                : "border-gray-200 bg-white"
                                }`}
                        >

                            <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl sm:h-16 sm:w-16 ${index === 1 ? "bg-teal-100" : "bg-gray-100"
                                }`}>
                                <Icon
                                    size={32}
                                    strokeWidth={1.5}
                                    className="text-teal-700"
                                />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h3 className="text-lg font-bold text-gray-900 sm:text-xl">
                                    {title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    {description}
                                </p>

                                <a
                                    href="#"
                                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-teal-700"
                                >
                                    Explore More
                                    <ArrowUpRight size={17} />
                                </a>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}

export default PropertyServices;
