import { FaStar } from "react-icons/fa";
import { AiOutlineDollarCircle } from "react-icons/ai";
import { Link } from "react-router";
const Card = ({ product }) => {
    return (
        <div>
            <div>
                <Link to={`/Shop/${product.id}`}>
                    <div className="card bg-white w-96 shadow-sm p-2">
                        <figure>
                            <img
                                className="w-full h-96  object-cover object-center object-top rounded-t-lg"
                                src={product.image}
                                alt="Shoes" />
                        </figure>
                        <div className="card-body">
                            <h2 className="card-title text-black">{product.title.slice(1, 30)}</h2>
                            <p className="text-black">{product.description.slice(1, 70)} ...</p>
                            <p className="flex justify-start items-center text-orange-500 gap-1 text-xl">
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                                <FaStar />
                            </p>
                            <div className="flex w-6 gap-2">
                                <p className="flex items-center gap-1 text-xl Primary-Color">{product.price}<AiOutlineDollarCircle /></p>
                                <p className="flex items-center gap-1 text-xl line-through bg-amber-500">{product.old_price}<AiOutlineDollarCircle /></p>
                            </div>
                            <div className="card-actions justify-end">
                                <button className="btn btn-primary">Buy Now</button>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default Card;