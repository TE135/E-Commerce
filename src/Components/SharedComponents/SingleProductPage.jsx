import { useParams } from "react-router";
import UseData from "../../Hooks/UseData";
import { FaStar } from "react-icons/fa";
import { useState } from "react";
const SingleProductPage = () => {
    const { Product } = UseData();
    const { id } = useParams();
    const FindProduct = Product.find((p) => p.id == id);

    const[AddNum,setAddNum] = useState(0);
    const Add = ()=>{
        setAddNum(AddNum + 1);
    }
    const Sub = ()=>{
        setAddNum(AddNum - 1);
    }

    if (!Product || Product.length === 0) {
        return <p>Loading...</p>;
    }


    
    return (
        <div>
            <div className="hero bg-base-200 min-h-screen container mx-auto ">
                <div className="hero-content flex-col lg:flex-row-reverse">
                    <img
                        alt={FindProduct.title}
                        src={FindProduct.image}
                        className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <h4 className="bg-green-400 w-24 px-2 py-1 rounded-md text-center text-white mb-2">{FindProduct.category}</h4>
                        <h1 className="text-5xl font-bold">{FindProduct.title}</h1>
                         <p className="py-2 pt-2 flex gap-10">
                            <p className="flex justify-start items-center text-orange-500 gap-1 text-xl">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </p>
                            <p>
                               total reating : {FindProduct.total_rating} 
                            </p>
                        </p>
                        <p>
                            price : {FindProduct.price} $
                        </p>
                        <p className="py-6 w-2/3">
                            {FindProduct.description}
                        </p>
                       <p className=" py-2">
                         <p>Stock : {FindProduct.stock}</p>
                         <p>closure : {FindProduct.closure}</p>
                       </p>

                       <div className="flex gap-6 mt-4">
                            <div>
                                 <button className="btn btn-primary ">Add To Cart</button>
                            </div>
                            <div className="flex gap-3 items-center justify-center ">
                                <button className="btn btn-secondary" onClick={Add}>+</button>
                                <p className="btn">{AddNum}</p>
                                <button disabled={AddNum < 1 ? true : false} className="btn btn-secondary" onClick={Sub}>-</button>
                            </div>
                       </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleProductPage;