import { FaCcVisa } from "react-icons/fa";
import { FaCcPaypal } from "react-icons/fa";
import { FaCcMastercard } from "react-icons/fa";
import { FaRegCreditCard } from "react-icons/fa";
import { Link } from "react-router";

const BottomFooter = () => {
    return (
        <div className="flex justify-between container mx-auto px-4 md:px-20 lg:px-24 py-4 items-center text-xl">
            <div>
                <p className="text-black">Copyright © 2026 <Link to="/about"><span className="Primary-Color font-extrabold">Enjel</span></Link> all rights reserved. Powered by <span className="Primary-Color font-extrabold">Towhid</span> .</p>
            </div>
            <div className="flex gap-4 text-4xl *:text-black">
                <FaCcVisa />
                <FaCcPaypal />
                <FaCcMastercard />
                <FaRegCreditCard />
            </div>
        </div>
    );
};

export default BottomFooter;