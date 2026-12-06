import AboutOne from "../../assets/Images/AboutSectionImageOne.webp"
import AboutTwo from "../../assets/Images/AboutSectionImageTwo.png"
import AboutThree from "../../assets/Images/AboutSectionImageThree.png"
import SectionHeading from "../../Components/SharedComponents/SectionHeading";
import Support from "../Home/Support/Support";
const About = () => {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4  md:flex-row py-4 container px-4 mx-auto mb-4">
                <div className="container pr-10 ">
                    <SectionHeading heading={"Who"} colorHeading={"We Are?"} description={"We’re here to serve only the best products for you. Enriching your homes with the best essentials."} /><br />

                    <p className="hidden md:block text-black">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                        Lorem Ipsum has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mx-auto ">
                    <img className="w-84 rounded-md flex-1" src={AboutThree} alt="" />
                    <div className="grid grid-cols-1 gap-3 ">
                        <img className="w-84 rounded-md flex-1" src={AboutTwo} alt="" />
                        <img className="w-84 rounded-md hidden md:block flex-1" src={AboutOne} alt="" />
                    </div>
                </div>
            </div>
            <div className="container px-4 mx-auto">
                <div className=" flex justify-center items-center my-4">
                    <SectionHeading heading={"Our"} colorHeading={"Services"} description={""} />
                </div>
                <div>
                    <Support />
                </div>
            </div>
        </div>
    );
};

export default About;