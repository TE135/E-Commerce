import UseData from "../../../Hooks/UseData";
import { Link } from "react-router";

const HomeCategory = () => {
    const { Category } = UseData();
    return (
        <div className="container mx-auto px-4 sm:px-6 md:px-8 py-28">
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                {Category.map((category) => (
                    <div className="flex flex-col bg-gray-100 m-2 px-16 py-3 rounded-md items-center text-center gap-3">
                        <Link to="/shop">
                            <img className="w-14 h-14 mb-3" src={category.image} alt="" />
                            <p className="text-gray-500">{category.name}</p>
                            <p className="text-gray-400">{category.items_count}</p>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeCategory;