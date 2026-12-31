


import { useState } from "react";
import { Search, Menu, X, ShoppingCart } from "lucide-react";


import { Link } from 'react-router-dom';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="w-full bg-black text-white">
            <div className="flex items-center justify-between gap-3 px-4 py-3">

                {/* Logo */}
                <a href="/" className="shrink-0 text-xl font-bold text-teal-500">
                    MyLogo
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/Home">Home</Link>
                    <Link to="/buy">Buy</Link>
                    <Link to="/rent">Rent</Link>
                    <Link to="/properties">Properties</Link>
                    <Link to="/contact">Contact</Link>
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-3">
                    <button className="bg-white px-5 py-3 text-black">
                        Sign Up
                    </button>

                    <button className="bg-teal-600 px-6 py-3">
                        Create A Listing
                    </button>

                    <button className="rounded-full border p-3">
                        <ShoppingCart size={22} />
                    </button>
                </div>

                {/* Mobile Search Form */}
                <form
                    onSubmit={(e) => e.preventDefault()}
                    className="flex min-w-0 flex-1 items-center rounded-md bg-white px-2 py-2 md:hidden"
                >
                    <Search size={17} className="shrink-0 text-gray-500" />
                    <input
                        type="search"
                        placeholder="Search..."
                        className="w-full min-w-0 bg-transparent px-2 text-sm text-black outline-none"
                    />
                </form>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="shrink-0 md:hidden"
                >
                    {menuOpen ? <X size={26} /> : <Menu size={26} />}
                </button>
            </div>

            {/* Mobile Dropdown */}
            {menuOpen && (
                <div className="flex flex-col gap-4 border-t border-gray-800 px-4 py-4 md:hidden">

                    <Link to="/Home">Home</Link>
                    <Link to="/buy">Buy</Link>
                    <Link to="/rent">Rent</Link>
                    <Link to="/properties">Properties</Link>
                    <Link to="/contact">Contact</Link>

                    <button className="bg-white px-4 py-2 text-black">
                        Sign Up
                    </button>
                    <button className="bg-teal-600 px-4 py-2">
                        Create A Listing
                    </button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;
