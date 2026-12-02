import UseData from "../../../../Hooks/UseData";
import { Link } from "react-router";
const Collection = () => {
    const { Collection } = UseData();
    return (
        <div >
           <div className="flex flex-wrap gap-4 justify-center items-center container mx-auto px-24 my-20">
                 {
                Collection.slice(1,7).map((C) => (
                    <div>
                        <div className="card bg-base-100 image-full w-96 shadow-sm">
                            <figure>
                                <img
                                    className="w-fit max-h-72"
                                    src={C.image}
                                    alt="Shoes" />
                            </figure>
                            <div className="card-body">
                                <h2 className="card-title font-extrabold">{C.name}</h2>
                                <div className="card-actions h-full items-end justify-end">
                                   <Link to="/shop"> <button className="btn btn-primary">Buy Now</button></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))
            }
           </div>
        </div>
    );
};

export default Collection;