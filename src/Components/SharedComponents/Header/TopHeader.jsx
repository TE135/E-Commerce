import { MdPhoneInTalk } from "react-icons/md";
import { AiOutlineWhatsApp } from "react-icons/ai";
const TopHeader = () => {
    return (
        <div className="bg-[#F8F8FB] py-3">
            <div className="flex items-center justify-between container mx-auto px-10">
                <div className="flex gap-6 items-center">
                    <div className="flex items-center gap-2">
                        <MdPhoneInTalk className="text-primary" />
                        <p className="text-primary">0186006****</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <AiOutlineWhatsApp className="text-primary" />
                        <p className="text-primary">018600*****</p>
                    </div>
                </div>
                <div className="text-primary hidden lg:block">
                    <p>World's Fastest Online Shopping Destination</p>
                </div>
                <div className="text-primary flex items-center gap-5 ">
                    <p>Help</p>
                    <p className="hidden md:block">Order</p>
                    <p className="hidden md:block">English</p>
                    <p>Contact Us</p>
                </div>
            </div>
        </div>
    );
};

export default TopHeader;