import { useState } from "react";
import { BiCategory } from "react-icons/bi";
import { FaShoppingCart } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { NavLink } from "react-router";

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    const linkStyle = ({ isActive }) =>
        `whitespace-nowrap ${isActive ? "Primary-Color font-semibold" : ""}`;

    return (
        <nav className="sticky top-0 w-full z-50 bg-white border-y border-gray-200 py-2">
            <div className="flex container px-4 sm:px-8 md:px-12 lg:px-24 mx-auto justify-between items-center rounded-md">
                <div className="flex shrink-0 items-center rounded-md gap-2 bg-emerald-600 px-3 py-2.5 lg:py-3 text-white text-sm lg:text-base whitespace-nowrap">
                    <BiCategory className="text-lg" />
                    <NavLink  to="/shop">All Category</NavLink>
                </div>

                <div className="hidden md:flex items-center md:gap-6 lg:gap-10 md:text-lg lg:text-xl text-gray-400">
                    <NavLink className={linkStyle} to="/">Home</NavLink>
                    <NavLink className={linkStyle} to="/Shop">Shop Now</NavLink>
                    <NavLink className={linkStyle} to="/About">About</NavLink>
                    <NavLink className={linkStyle} to="/Blog">Blog</NavLink>
                    <NavLink className={linkStyle} to="/Contact">Contact</NavLink>
                </div>

                <NavLink
                    to="/Shop"
                    className="hidden md:flex shrink-0 items-center gap-2 bg-emerald-600 px-3 lg:px-4 py-2.5 lg:py-3 rounded-xl text-white text-sm lg:text-base whitespace-nowrap"
                >
                    <FaShoppingCart />
                    <p>Shop Now</p>
                </NavLink>

                <button
                    type="button"
                    aria-label="Toggle Menu"
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-2xl p-1.5 rounded-md hover:bg-gray-100"
                >
                    {isOpen ? <HiX /> : <HiMenu />}
                </button>
            </div>

            {isOpen && (
                <div className="md:hidden mt-3 pt-3 pb-2 px-4 border-t border-gray-200 bg-white">
                    <div className="flex flex-col items-center gap-3 text-base">
                        <NavLink onClick={closeMenu} className={linkStyle} to="/">Home</NavLink>
                        <NavLink onClick={closeMenu} className={linkStyle} to="/Shop">Shop Now</NavLink>
                        <NavLink onClick={closeMenu} className={linkStyle} to="/About">About</NavLink>
                        <NavLink onClick={closeMenu} className={linkStyle} to="/Blog">Blog</NavLink>
                        <NavLink onClick={closeMenu} className={linkStyle} to="/Contact">Contact</NavLink>

                        <NavLink
                            onClick={closeMenu}
                            to="/Shop"
                            className="mt-1 w-full max-w-xs justify-center flex items-center gap-2 bg-emerald-600 px-4 py-2.5 rounded-xl text-white md:hidden"
                        >
                            <FaShoppingCart />
                            <span>Shop Now</span>
                        </NavLink>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default NavBar;