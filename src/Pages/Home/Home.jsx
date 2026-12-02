import Hero from "./HomeComponents/Hero";
import HomeCategory from "./HomeComponents/HomeCategory";
import PopularProduct from "./PopularProduct/PopularProduct";
import LatestExclusive from "./HomeComponents/LatestExclusive";
import NewProduct from "./HomeComponents/NewProduct/NewProduct";
import Collection from "./HomeComponents/Collection/Collection";
import Support from "./Support/Support";
const Home = () => {
    return (
        <div>
            <Hero />
            <HomeCategory />
            <PopularProduct />
            <LatestExclusive />
            <NewProduct />
            <Collection />
            <Support />
        </div>
    );
};

export default Home;