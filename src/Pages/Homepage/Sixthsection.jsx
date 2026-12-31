

import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const previews = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=85",
    title: "Homepage Demo",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700&q=85",
    title: "Property Layout",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56c0a?w=700&q=85",
    title: "Modern Design",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=700&q=85",
    title: "Premium Demo",
  },
];

function RealPressBanner() {
  const scrollRef = useRef(null);

  return (
    <section className="overflow-hidden bg-[#24488F] text-white">

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-2 lg:gap-6 lg:py-16">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* LOGO */}
          <a href="/" className="mb-7 inline-flex items-center gap-2 text-2xl font-semibold sm:mb-9">
            <span className="text-3xl">≋</span>
            RealPress
          </a>

          <h2 className="max-w-2xl text-3xl font-bold leading-tight sm:text-4xl lg:text-4xl xl:text-5xl">
            Explore More Premium Features And Dynamic Layouts With RealPress
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100 sm:text-base">
            Try different demos to unlock advanced functionalities
            and a richer experience!
          </p>

          <button className="mt-7 inline-flex items-center gap-3 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#24488F] transition hover:bg-blue-50">
            Explore More
            <ArrowRight size={18} />
          </button>

        </div>

        {/* RIGHT SWIPEABLE GALLERY */}
        <div className="relative min-w-0 lg:-mr-24">

          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 touch-pan-x [scrollbar-width:thin] [scrollbar-color:#9BB5E5_transparent]"
          >

            {previews.map((preview) => (

              <div
                key={preview.id}
                className="group relative w-[78%] shrink-0 snap-center overflow-hidden rounded-xl bg-white shadow-xl sm:w-[65%] lg:w-[75%]"
              >

                <img
                  src={preview.image}
                  alt={preview.title}
                  draggable="false"
                  className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 pt-12">
                  <h3 className="font-semibold text-white">
                    {preview.title}
                  </h3>
                </div>

              </div>

            ))}

          </div>

          <p className="mt-2 text-center text-xs text-blue-100 lg:text-left">
            Swipe to explore more designs →
          </p>

        </div>

      </div>

    </section>
  );
}

export default RealPressBanner;
