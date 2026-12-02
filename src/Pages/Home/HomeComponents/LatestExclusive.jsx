import Cover from "../../../assets/Images/ExclusiveCover.jpg"
import { Link } from "react-router";
const LatestExclusive = () => {
    return (
       <div className="relative w-full h-[360px] sm:h-[460px] md:h-[540px] lg:h-[620px] overflow-hidden mt-4 md:mt-5 lg:mt-8">
            <div className="w-full h-full bg-cover bg-center sm:bg-left bg-no-repeat px-4 sm:px-8 md:px-14 lg:px-24" style={{ backgroundImage: `url(${Cover})` }}>
                <div className="text-white container px-8 md:px-20 lg:px-24 mx-auto flex flex-col justify-center items-end text-end h-full gap-2 md:gap-3 lg:gap-4">
                    <p className="text-xl md:text-2xl font-semibold">30% off sale</p>
                    <h3 className="text-2xl md:text-3xl lg:text-5xl font-semibold">Latest Exclusive <br />
                        Summer Collection</h3>
                    <Link className="bg-emerald-500 rounded-md px-4 text-sm py-2 sm:text-base md:text-xl md:py-3 " to= "/shop">Shop Now</Link>
                </div>
            </div>
        </div>
    );
};

export default LatestExclusive;