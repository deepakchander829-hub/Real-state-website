



import { useRef } from "react";
import { CalendarDays, Folder } from "lucide-react";

const blogs = [
    {
        id: 1,
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=85",
        title: "Want To Succeed In Real Estate? Focus On These Habits",
        date: "January 10, 2022",
        category: "Technology",
        description:
            "A fairy tale (alternative names include fairytale, fairy story, magic tale, or wonder tale) is a short story that belongs to the folklore genre.",
    },
    {
        id: 2,
        image:
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=85",
        title: "Want To Succeed In Real Estate? Focus On These Habits",
        date: "January 10, 2022",
        category: "Technology",
        description:
            "A fairy tale (alternative names include fairytale, fairy story, magic tale, or wonder tale) is a short story that belongs to the folklore genre.",
    },
    {
        id: 3,
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56c0a?w=800&q=85",
        title: "Want To Succeed In Real Estate? Focus On These Habits",
        date: "January 10, 2022",
        category: "Technology",
        description:
            "A fairy tale (alternative names include fairytale, fairy story, magic tale, or wonder tale) is a short story that belongs to the folklore genre.",
    },
    {
        id: 4,
        image:
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=85",
        title: "How To Find Your Dream Property Easily",
        date: "February 15, 2022",
        category: "Real Estate",
        description:
            "Discover useful property tips and explore modern ways to find your perfect home.",
    },
    {
        id: 5,
        image:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=85",
        title: "Tips For Choosing Your Dream Home",
        date: "March 12, 2022",
        category: "Property",
        description:
            "Learn how to choose a property that matches your lifestyle and investment goals.",
    },
];

function BlogSection() {
    const sliderRef = useRef(null);
    const isDragging = useRef(false);
    const startX = useRef(0);
    const scrollStart = useRef(0);
    const hasMoved = useRef(false);

    // MOUSE DRAG START
    const handleMouseDown = (e) => {
        if (e.button !== 0) return;

        isDragging.current = true;
        hasMoved.current = false;
        startX.current = e.clientX;
        scrollStart.current = sliderRef.current.scrollLeft;
    };

    // MOUSE DRAG MOVE
    const handleMouseMove = (e) => {
        if (!isDragging.current) return;

        const distance = e.clientX - startX.current;

        if (Math.abs(distance) > 3) {
            hasMoved.current = true;
        }

        if (hasMoved.current) {
            e.preventDefault();

            sliderRef.current.scrollLeft =
                scrollStart.current - distance;
        }
    };

    // MOUSE DRAG STOP
    const stopDragging = () => {
        isDragging.current = false;
    };

    // PREVENT CLICK AFTER DRAG
    const handleClickCapture = (e) => {
        if (hasMoved.current) {
            e.preventDefault();
            e.stopPropagation();
            hasMoved.current = false;
        }
    };

    return (
        <section className="w-full overflow-hidden bg-black px-4 py-14 sm:px-8 lg:px-12">

            <div className="mx-auto max-w-7xl">

                {/* SECTION HEADING */}
                <div className="mb-9 text-center sm:mb-12">

                    <p className="text-xs font-semibold uppercase tracking-widest text-teal-500">
                        Latest Updates
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
                        Our Blogs
                    </h2>

                    <p className="mt-3 text-sm text-gray-400">
                        Discover the latest news and insights about real estate.
                    </p>

                </div>

                {/* DRAGGABLE BLOG CAROUSEL */}
                <div
                    ref={sliderRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={stopDragging}
                    onMouseLeave={stopDragging}
                    onClickCapture={handleClickCapture}
                    onDragStart={(e) => e.preventDefault()}
                    className="
            flex gap-4 overflow-x-auto
            snap-x snap-mandatory
            overscroll-x-contain
            touch-pan-x
            cursor-grab active:cursor-grabbing
            select-none
            pb-2
            sm:gap-5
            lg:gap-6
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
                >

                    {blogs.map((blog) => (

                        <article
                            key={blog.id}
                            className="
                flex w-[88%] shrink-0 snap-start
                flex-col overflow-hidden
                rounded-xl border border-gray-200
                bg-white shadow-lg
                sm:w-[48%]
                lg:w-[calc((100%-3rem)/3)]
              "
                        >

                            {/* BLOG IMAGE */}
                            <div className="aspect-[4/3] overflow-hidden">

                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    draggable="false"
                                    className="
                    h-full w-full object-cover
                    transition duration-500
                    hover:scale-105
                    pointer-events-none
                  "
                                />

                            </div>

                            {/* BLOG DETAILS */}
                            <div className="flex flex-1 flex-col p-4 sm:p-5">

                                <h3 className="text-base font-bold leading-6 text-gray-900 sm:text-lg">
                                    {blog.title}
                                </h3>

                                {/* DATE AND CATEGORY */}
                                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500 sm:text-sm">

                                    <div className="flex items-center gap-2">
                                        <CalendarDays size={19} />
                                        <span>{blog.date}</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <Folder size={19} />
                                        <span>{blog.category}</span>
                                    </div>

                                </div>

                                {/* DESCRIPTION */}
                                <p className="mt-4 text-sm leading-6 text-gray-500">
                                    {blog.description}
                                </p>

                            </div>

                        </article>

                    ))}

                </div>

                {/* VIEW ALL BUTTON */}
                <div className="mt-9 flex justify-center">

                    <button className="rounded-lg bg-blue-900 px-8 py-3 text-sm font-semibold text-white transition hover:bg-blue-800">
                        View All
                    </button>

                </div>

            </div>

        </section>
    );
}

export default BlogSection;
