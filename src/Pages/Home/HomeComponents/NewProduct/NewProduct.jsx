import SectionHeading from "../../../../Components/SharedComponents/SectionHeading";
import UseData from "../../../../Hooks/UseData";
import Card from "../../../../Components/SharedComponents/Card";
const NewProduct = () => {
    const {Product} = UseData();
    return (
        <div className="mt-10">
            <div className="flex px-24 mx-auto">
                <SectionHeading heading={"Day of"} colorHeading={"The deal"} description={"Don't wait. The time will never be just right."} />
            </div>
            <div>
                <div className="flex gap-4 flex-wrap justify-center mt-14">
                    {
                        Product.slice(-4).map((p)=>(
                            <Card product={p} />
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default NewProduct;