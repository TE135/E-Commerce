import Logo from "../../../../src/assets/Images/Logo.png"
import { FaUser } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import {Link} from "react-router";
const MidHeader = () => {
    return (
        <div>
            <div className="flex items-center justify-between container mx-auto px-7 md:px-20 lg:px-24">
                <div>
                    <img className="w-8" src={Logo} alt="Logo" />
                </div>
                <div>
                    <label className="input w-96 bg-white border border-gray-400 ">
                        <svg className="h-[1em] opacity-50 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input type="search" className="pr-20 sm:pr-10 placeholder:text-gray-400" required placeholder="Search ... " />
                    </label>
                </div>
                <div>
                    <div className="flex items-center justify-between gap-4 container py-3 ">
                        <div className="flex items-center gap-2">
                            <Link to="/login"><FaUser className="text-3xl text-black" /></Link>
                            <div className="hidden md:block">
                                <p className="text-primary">Account</p>
                                <p className="text-black"><Link to="/login">Login</Link></p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                           <Link to="/login"><FaShoppingCart className="text-3xl text-black" /></Link> 
                            <div className="hidden md:block">
                                <p className="text-primary">Cart</p>
                                <p className="text-black"><Link to="/login">Login</Link></p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MidHeader;