



const properties = [
    {
        id: 1,
        title: "High-Rise Townhouse",
        image:
            "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000&q=85",
    },
    {
        id: 2,
        title: "Luxury Commercial Tower",
        image:
            "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200&q=85",
    },
    {
        id: 3,
        title: "Modern Glass Building",
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000&q=85",
    },
    {
        id: 4,
        title: "Premium Office Space",
        image:
            "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000&q=85",
    },
];

function PropertyGallery() {
    return (
        <section className="bg-black px-4 py-12 sm:px-8 lg:px-12 lg:py-16">

            <div className="mx-auto max-w-7xl">

                {/* HEADING */}
                <div className="mb-8 text-center sm:mb-10">

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-500">
                        Explore Our Collection
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                        Featured Properties
                    </h2>

                </div>

                {/* GALLERY GRID */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">

                    {properties.map((property, index) => (

                        <div
                            key={property.id}
                            className={`
                group relative min-w-0 overflow-hidden rounded-xl
                ${index === 0
                                    ? "col-span-2 aspect-[16/9] lg:col-span-2 lg:aspect-[1/1]"
                                    : index === 1
                                        ? "col-span-2 aspect-[16/9] lg:col-span-4 lg:aspect-[2/1]"
                                        : "col-span-1 aspect-[4/5] lg:col-span-3 lg:aspect-[3/2]"
                                }
              `}
                        >

                            {/* PROPERTY IMAGE */}
                            <img
                                src={property.image}
                                alt={property.title}
                                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                            />

                            {/* DARK OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                            {/* PROPERTY TITLE */}
                            <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5 lg:p-7">

                                <h3 className="text-sm font-bold text-white sm:text-lg lg:text-xl">
                                    {property.title}
                                </h3>

                                <p className="mt-1 hidden text-xs text-gray-300 sm:block">
                                    Explore our exclusive property collection
                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>
        </section>
    );
}

export default PropertyGallery;
