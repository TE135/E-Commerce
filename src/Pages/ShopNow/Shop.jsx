import UseData from "../../Hooks/UseData";
import Card from "../../Components/SharedComponents/Card";
import { useState } from "react";

const Shop = () => {
    const { Category, Product } = UseData();
    const [category, setCategory] = useState("");
    const [size, setSize] = useState("");

    const HandleSize = (p) => {
        setSize(p);
    }
    const HandleCategory = (Name) => {
        setCategory(Name);
    }
    const FilterData = Product.filter((p) => {
        const SizeFilter = size ? p.sizes.includes(size) : true;
        const CategoryFilter = category ? p.category === category : true;

        return SizeFilter & CategoryFilter
    }
    )
    return (
        <div>
            <div className="grid gap-2 pt-2 md:gap-10 grid-rows-1 md:grid-cols-12 mx-auto items-center container">
                <div className="md:col-span-2 ">

                    <div className="border px-36 md:px-2 flex gap-2 md:gap-6 md:block border-gray-400 p-2 rounded-md ">
                        <div className="mx-auto ">
                            <h3 className="border-b border-gray-400  text-xl pb-2 mb-2 text-black">Category</h3>
                            {
                                Category.map((Pro) => (
                                    <div className="flex gap-2 items-center mb-2">
                                        <input type="checkbox" checked={category === Pro.name} style={{ colorScheme: "light" }} />
                                        <p className="cursor-pointer text-black" onClick={() => HandleCategory(Pro.name)}>{Pro.name}</p>
                                    </div>
                                ))
                            }

                        </div>

                        <div className=" mx-auto">
                            <h3 className="border-b w-full border-gray-400   text-xl py-0 md:py-2 mt-0 md:mt-4 mb-2 pb-2 text-black">Size</h3>
                            {
                                [...new Set(Product.flatMap((p) => p.sizes))].map((p) => (
                                    <div className="flex gap-2 items-center mb-2 ">
                                        <input type="checkbox" checked={size === p} style={{ colorScheme: "light" }} />
                                        <p className="cursor-pointer text-black" onClick={() => HandleSize(p)}>{p}</p>
                                    </div>
                                ))
                            }
                        </div>
                    </div>
                </div>
                <div className="md:col-span-10 h-screen md:h-[560px] overflow-y-scroll mb-0 ">
                    {
                        FilterData.length > 0 ? (
                            <div className="grid w-full sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ">
                                {
                                    FilterData.map((product) =>
                                        <div className="mx-auto">
                                            <Card product={product} />
                                        </div>
                                    )
                                }
                            </div>
                        ) : <div className="text-center text-2xl text-black">Opps ! Data is not found</div>
                    }

                </div>
            </div>
        
        </div>
    );
};

export default Shop;