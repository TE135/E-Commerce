import SectionHeading from "../../Components/SharedComponents/SectionHeading";
import ContactCard from "./ContactComponents/ContactCard";
import { MdEmail } from "react-icons/md";
const Contact = () => {
    return (
        <div>
            <div className="container px-4 mx-auto">
                <div className=" flex items-center my-4">
                    <SectionHeading heading={"Contact"} colorHeading={"With Us"} description={"Customer service should not be a department. It should be the entire company."} />
                </div>
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-3 container py-10 gap-3 mx-auto">
                        <ContactCard Title={"Contact with Email:"} ContactAddress={"Email: towhidchy@gamil.com"} Logo={<MdEmail />}/>
                        <ContactCard Title={"Contact with Email:"} ContactAddress={"Email: towhidchy@gamil.com"} Logo={<MdEmail />}/>
                        <ContactCard Title={"Contact with Email:"} ContactAddress={"Email: towhidchy@gamil.com"} Logo={<MdEmail />}/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;