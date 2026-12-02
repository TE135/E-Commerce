import SectionHeading from "../../../Components/SharedComponents/SectionHeading";
import Card from "../../../Components/SharedComponents/Card";
import { useState } from "react";
import UseData from "../../../Hooks/UseData";
import { TbCategoryPlus } from "react-icons/tb";
import { Link } from "react-router";

const PopularProduct = () => {
    const { Product, Category } = UseData();
    const [CategoryName, setCategoryName] = useState("");

    const HandleCategory = (name) => {
        setCategoryName(name);
    }
    const FilterValue = CategoryName ? Product.filter((p) => p.category === CategoryName) : Product;
    return (
        <div >
            <div className="container px-10 mx-auto py-20">
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center  ">
                    <div>
                        <SectionHeading heading={"Popular"} colorHeading={"Products"} description={"Shop online for new arrivals and get free shipping!"} />
                    </div>
                    <div className="flex gap-6 justify-center">
                        {
                            Category.map((Nm) => (
                                <div>
                                    <p className="cursor-pointer" onClick={() => HandleCategory(Nm.name)}>{Nm.name}</p>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
            <div className="flex gap-4 flex-wrap justify-center my-8">
                {
                    FilterValue
                        .sort((a, b) => (
                            b.rating - a.rating
                        ))
                        .slice(0, 8)
                        .map((product) => (
                            <Card product={product} />
                        ))
                }
            </div>
            <div className="container flex justify-center items-center mx-auto cursor-pointer">
                <Link to="/shop">
                    <div className="bg-emerald-400 flex gap-1 items-center justify-center py-2 w-36 rounded-md text-white text-xl">
                        <p>View More</p>
                        <TbCategoryPlus />
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default PopularProduct;