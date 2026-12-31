




import {
    Search,
    MapPin,
    BedDouble,
    Bath,
    Ruler,
    Heart,
    GitCompareArrows,
    Star
} from "lucide-react";

const properties = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
        title: "High-Rise Townhouse",
        location: "Southwestern Ontario, Ontario, Canada",
        price: "$ 1,239",
        rating: "4.8"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
        title: "Modern Luxury House",
        location: "Southwestern Ontario, Ontario, Canada",
        price: "$ 1,239",
        rating: "4.8"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
        title: "Luxury Villa",
        location: "Southwestern Ontario, Ontario, Canada",
        price: "$ 1,239",
        rating: "4.8"
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
        title: "Modern Family House",
        location: "Southwestern Ontario, Ontario, Canada",
        price: "$ 1,239",
        rating: "4.8"
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
        title: "Premium Residence",
        location: "Southwestern Ontario, Ontario, Canada",
        price: "$ 1,239",
        rating: "4.8"
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
        title: "Luxury Modern Villa",
        location: "Southwestern Ontario, Ontario, Canada",
        price: "$ 1,239",
        rating: "4.8"
    }
];

function PropertySection() {
    return (
        <section className=" pt-3  min-h-screen bg-black px-3 pb-12 sm:px-6 lg:px-10">

            {/* SEARCH FORM */}
            <div className="mx-auto mt-5 flex max-w-7xl flex-col gap-3 rounded-xl bg-gray-300 p-3 sm:flex-row sm:items-center sm:p-4">
                <div className="  flex min-w-0 flex-1 items-center gap-3 rounded-lg bg-white px-4 py-4">
                    <Search className="shrink-0 text-gray-400" size={22} />

                    <input
                        type="text"
                        placeholder="Enter Your Area Name or Location"
                        className="w-full min-w-0 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-500"
                    />
                </div>

                <button className="w-full rounded-lg bg-teal-600 px-10 py-4 text-sm font-semibold text-white transition hover:bg-teal-700 sm:w-auto sm:min-w-56">
                    Search
                </button>

            </div>

            {/* SECTION HEADING */}
            <div className="mx-auto mb-9 mt-10 text-center sm:mb-12">

                <p className="text-xs font-bold uppercase tracking-wider text-gray-400 sm:text-sm">
                    Discover Our Properties
                </p>

                <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                    Latest Property
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm text-gray-400">
                    Explore our latest properties and find the perfect place for you.
                </p>

            </div>

            {/* PROPERTY GRID */}
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">

                {properties.map((property) => (


                    <article
                        key={property.id}
                        className="group flex flex-row overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg sm:flex-col"
                    >

                        {/* PROPERTY IMAGE */}
                        <div className="relative aspect-square w-[38%] shrink-0 overflow-hidden sm:aspect-[4/3] sm:w-full">

                            <img
                                src={property.image}
                                alt={property.title}
                                className="h-full w-full object-cover"
                            />

                            <span className="absolute left-2 top-2 rounded bg-white px-2 py-1 text-[10px] font-medium text-gray-800 sm:left-3 sm:top-3 sm:text-xs">
                                For Rent
                            </span>

                            <div className="absolute right-2 top-2 flex flex-col gap-2">
                                <button className="rounded-full bg-white/90 p-1.5 text-gray-600 sm:p-2.5">
                                    <Heart size={17} />
                                </button>

                                <button className="rounded-full bg-white/90 p-1.5 text-gray-600 sm:p-2.5">
                                    <GitCompareArrows size={17} />
                                </button>
                            </div>

                            <div className="absolute bottom-2 left-2 flex items-center gap-1 rounded bg-white px-1.5 py-1 text-[10px] sm:text-xs">
                                <Star size={13} fill="#F59E0B" stroke="#F59E0B" />
                                {property.rating}
                            </div>

                        </div>

                        {/* PROPERTY DETAILS */}
                        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-2.5 sm:p-5">

                            <div>
                                <h3 className="line-clamp-2 text-xs font-bold text-gray-900 sm:text-base">
                                    {property.title}
                                </h3>

                                <div className="mt-2 flex items-start gap-1 text-gray-500 sm:mt-3 sm:items-center sm:gap-2">
                                    <MapPin size={16} className="mt-0.5 shrink-0 sm:mt-0 sm:size-5" />

                                    <p className="line-clamp-2 text-[10px] leading-4 sm:text-sm">
                                        {property.location}
                                    </p>
                                </div>

                                {/* PROPERTY FEATURES */}
                                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-gray-500 sm:mt-4 sm:justify-between">

                                    <div className="flex items-center gap-1 text-xs">
                                        <BedDouble size={16} />
                                        <span>41</span>
                                    </div>

                                    <div className="flex items-center gap-1 text-xs">
                                        <Bath size={16} />
                                        <span>32</span>
                                    </div>

                                    <div className="hidden items-center gap-1 text-xs sm:flex">
                                        <Ruler size={17} />
                                        <span>122.280 sqft</span>
                                    </div>

                                </div>
                            </div>

                            {/* PRICE AND DETAILS */}
                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 pt-3 sm:mt-4">

                                <div className="min-w-0">
                                    <span className="text-sm font-extrabold text-blue-900 sm:text-2xl">
                                        {property.price}
                                    </span>

                                    <span className="ml-1 text-[10px] text-gray-500 sm:text-xs">
                                        /Month
                                    </span>
                                </div>

                                <button className="rounded-md border border-blue-800 px-2 py-1.5 text-[10px] font-semibold text-blue-900 hover:bg-blue-900 hover:text-white sm:rounded-lg sm:px-4 sm:py-2 sm:text-sm">
                                    <span className="sm:hidden">Details</span>
                                    <span className="hidden sm:inline">View Detail</span>
                                </button>

                            </div>

                        </div>

                    </article>

                ))}

            </div>

            {/* VIEW ALL BUTTON */}
            <div className="mt-9 flex justify-center">
                <button className="rounded-lg bg-blue-900 px-7 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">
                    View All Properties
                </button>
            </div>

        </section>
    );
}

export default PropertySection;
