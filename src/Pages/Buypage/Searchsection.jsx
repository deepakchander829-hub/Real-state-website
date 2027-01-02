
import { useState, useEffect } from "react";

import {
    ChevronRight,
    ChevronDown,
    Search,
    SlidersHorizontal,
    RotateCcw,
    ArrowLeftRight,
    X,
} from "lucide-react";

const PropertyFilter = ({ onSearch }) => {

    // INITIAL FILTER VALUES

    const initialFilters = {
        keyword: "",
        status: "",
        type: "",
        beds: "",
        baths: "",
        minPrice: "",
        maxPrice: "",
        minArea: "",
        maxArea: "",
        minYear: "",
        maxYear: "",
    };

    const [filters, setFilters] = useState(initialFilters);

    const [showDesktopFilters, setShowDesktopFilters] =
        useState(false);

    const [showMobileFilters, setShowMobileFilters] =
        useState(false);

    // UPDATE FILTER

    const updateFilter = (key, value) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    };

    // RESET FILTERS

    const resetFilters = () => {
        setFilters(initialFilters);
    };

    // SEARCH

    const handleSearch = (e) => {
        e.preventDefault();

        onSearch?.(filters);

        console.log("Search Filters:", filters);
    };

    // APPLY MOBILE FILTERS

    const applyMobileFilters = () => {
        setShowMobileFilters(false);
        onSearch?.(filters);
    };

    // PREVENT BACKGROUND SCROLL WHEN DRAWER OPEN

    useEffect(() => {
        if (!showMobileFilters) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [showMobileFilters]);

    // CLOSE DRAWER WITH ESCAPE

    useEffect(() => {
        if (!showMobileFilters) return;

        const handleEscape = (e) => {
            if (e.key === "Escape") {
                setShowMobileFilters(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [showMobileFilters]);

    // SELECT FIELD

    const SelectField = ({
        label,
        value,
        options,
        onChange,
    }) => (

        <div className="relative min-w-0">

            <select
                value={value}
                onChange={onChange}
                className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-3 py-3.5 pr-9 text-sm text-gray-600 outline-none transition focus:border-[#244F89]"
            >

                <option value="">{label}</option>

                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}

            </select>

            <ChevronDown
                size={17}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

        </div>

    );

    // RANGE FIELD

    const RangeField = ({
        title,
        first,
        second,
        firstPlaceholder,
        secondPlaceholder,
    }) => (

        <div className="min-w-0">

            <label className="mb-3 block text-sm font-medium text-gray-700">
                {title}
            </label>

            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">

                <input
                    type="number"
                    placeholder={firstPlaceholder}
                    value={filters[first]}
                    onChange={(e) =>
                        updateFilter(first, e.target.value)
                    }
                    className="w-full min-w-0 rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#244F89]"
                />

                <ArrowLeftRight
                    size={16}
                    className="shrink-0 text-gray-400"
                />

                <input
                    type="number"
                    placeholder={secondPlaceholder}
                    value={filters[second]}
                    onChange={(e) =>
                        updateFilter(second, e.target.value)
                    }
                    className="w-full min-w-0 rounded-lg border border-gray-200 bg-white px-3 py-3 text-sm outline-none focus:border-[#244F89]"
                />

            </div>

        </div>

    );

    // ALL FILTER FIELDS

    const FilterFields = () => (

        <>

            {/* STATUS / TYPE / BEDS / BATHS */}

            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                <SelectField
                    label="Status"
                    value={filters.status}
                    onChange={(e) =>
                        updateFilter("status", e.target.value)
                    }
                    options={[
                        "For Rent",
                        "For Sale",
                    ]}
                />

                <SelectField
                    label="Property Type"
                    value={filters.type}
                    onChange={(e) =>
                        updateFilter("type", e.target.value)
                    }
                    options={[
                        "Apartment",
                        "House",
                        "Villa",
                        "Office",
                        "Townhouse",
                    ]}
                />

                <SelectField
                    label="Beds"
                    value={filters.beds}
                    onChange={(e) =>
                        updateFilter("beds", e.target.value)
                    }
                    options={[
                        "1",
                        "2",
                        "3",
                        "4",
                        "5+",
                    ]}
                />

                <SelectField
                    label="Baths"
                    value={filters.baths}
                    onChange={(e) =>
                        updateFilter("baths", e.target.value)
                    }
                    options={[
                        "1",
                        "2",
                        "3",
                        "4",
                        "5+",
                    ]}
                />

            </div>

            {/* PRICE / AREA / YEAR */}

            <div className="grid grid-cols-1 gap-5 border-t border-gray-200 pt-5 md:grid-cols-2 lg:grid-cols-3">

                <RangeField
                    title="Price"
                    first="minPrice"
                    second="maxPrice"
                    firstPlaceholder="Min Price"
                    secondPlaceholder="Max Price"
                />

                <RangeField
                    title="Area"
                    first="minArea"
                    second="maxArea"
                    firstPlaceholder="Min Area"
                    secondPlaceholder="Max Area"
                />

                <RangeField
                    title="Year Built"
                    first="minYear"
                    second="maxYear"
                    firstPlaceholder="Min Year"
                    secondPlaceholder="Max Year"
                />

            </div>

        </>

    );

    return (

        <section className="w-full bg-[#F1F1F1]">

            {/* BREADCRUMB */}

            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-8 lg:px-10">

                <div className="flex items-center gap-2 text-sm">

                    <a
                        href="/"
                        className="text-gray-900 transition hover:text-[#244F89]"
                    >
                        Home
                    </a>

                    <ChevronRight
                        size={16}
                        className="text-gray-400"
                    />

                    <span className="text-gray-400">
                        Listing
                    </span>

                </div>

            </div>

            {/* SEARCH SECTION */}

            <div className="bg-black px-4 py-8 sm:px-8 lg:px-10 lg:py-12">

                <div className="mx-auto max-w-7xl">

                    {/* HEADING */}

                    <div className="mb-7 flex flex-wrap items-center justify-between gap-3">

                        <h2 className="text-2xl font-bold text-white sm:text-3xl">
                            Property Listing
                        </h2>

                        <p className="text-sm text-gray-400">
                            Find Your Perfect Property
                        </p>

                    </div>

                    <form onSubmit={handleSearch}>

                        {/* MAIN SEARCH BAR */}

                        <div className="flex w-full items-center gap-2">

                            {/* SEARCH INPUT */}

                            <div className="min-w-0 flex-1">

                                <input
                                    type="search"
                                    placeholder="What are you looking for?"
                                    value={filters.keyword}
                                    onChange={(e) =>
                                        updateFilter("keyword", e.target.value)
                                    }
                                    className="h-12 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm text-gray-800 outline-none placeholder:text-gray-500 focus:border-[#244F89] sm:px-5"
                                />

                            </div>

                            {/* SEARCH ICON BUTTON */}

                            <button
                                type="submit"
                                aria-label="Search properties"
                                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#244F89] text-white transition hover:bg-[#1C3B6D] sm:w-14"
                            >

                                <Search size={21} />

                            </button>

                            {/* FILTER BUTTON */}

                            <button
                                type="button"
                                aria-label="Open filters"
                                aria-expanded={
                                    showDesktopFilters || showMobileFilters
                                }
                                onClick={() => {

                                    if (window.innerWidth < 1024) {
                                        setShowMobileFilters(true);
                                    } else {
                                        setShowDesktopFilters((prev) => !prev);
                                    }

                                }}
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border transition sm:w-14 ${showDesktopFilters
                                    ? "border-[#244F89] bg-[#244F89] text-white"
                                    : "border-gray-200 bg-white text-[#244F89] hover:bg-gray-100"
                                    }`}
                            >

                                <SlidersHorizontal size={21} />

                            </button>

                        </div>

                        {/* DESKTOP FILTER PANEL */}

                        {showDesktopFilters && (

                            <div className="mt-3 hidden rounded-xl border border-gray-200 bg-[#F1F1F1] p-5 lg:block">

                                <div className="mb-5 flex items-center justify-between">

                                    <h3 className="text-lg font-semibold text-gray-800">
                                        Property Filters
                                    </h3>

                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                        className="flex items-center gap-2 text-sm font-medium text-[#244F89] hover:underline"
                                    >

                                        <RotateCcw size={16} />

                                        Reset Filters

                                    </button>

                                </div>

                                <div className="space-y-5">

                                    <FilterFields />

                                </div>

                                <div className="mt-5 flex justify-end border-t border-gray-200 pt-5">

                                    <button
                                        type="submit"
                                        className="rounded-lg bg-[#244F89] px-7 py-3 text-sm font-semibold text-white hover:bg-[#1C3B6D]"
                                    >
                                        Apply Filters
                                    </button>

                                </div>

                            </div>

                        )}

                    </form>

                </div>

            </div>

            {/* MOBILE LEFT OFFCANVAS */}

            {showMobileFilters && (

                <div className="fixed inset-0 z-[100] lg:hidden">

                    {/* BACKDROP */}

                    <button
                        type="button"
                        aria-label="Close filters"
                        onClick={() => setShowMobileFilters(false)}
                        className="absolute inset-0 h-full w-full cursor-default bg-black/60"
                    />

                    {/* DRAWER */}

                    <aside className="absolute inset-y-0 left-0 flex w-[85%] max-w-[390px] flex-col bg-white shadow-2xl animate-[slideIn_300ms_ease-out]">

                        {/* DRAWER HEADER */}

                        <div className="flex shrink-0 items-center justify-between border-b border-gray-200 px-5 py-4">

                            <div>

                                <h3 className="text-lg font-bold text-gray-900">
                                    Property Filters
                                </h3>

                                <p className="mt-1 text-xs text-gray-500">
                                    Find your perfect property
                                </p>

                            </div>

                            <button
                                type="button"
                                aria-label="Close filter panel"
                                onClick={() => setShowMobileFilters(false)}
                                className="rounded-lg bg-gray-100 p-2 text-gray-700 transition hover:bg-gray-200"
                            >

                                <X size={21} />

                            </button>

                        </div>

                        {/* DRAWER BODY */}

                        <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain p-5">

                            <FilterFields />

                        </div>

                        {/* DRAWER FOOTER */}

                        <div className="flex shrink-0 gap-3 border-t border-gray-200 bg-white p-4">

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 px-3 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                            >

                                <RotateCcw size={16} />

                                Reset

                            </button>

                            <button
                                type="button"
                                onClick={applyMobileFilters}
                                className="flex-1 rounded-lg bg-[#244F89] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#1C3B6D]"
                            >

                                Apply Filters

                            </button>

                        </div>

                    </aside>

                </div>

            )}

        </section>

    );

};

export default PropertyFilter;
