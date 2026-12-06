import Header from "../Components/SharedComponents/Header/Header";
import Footer from "../Components/SharedComponents/Footer/Footer";
import NavBar from "../Components/SharedComponents/Header/NavBar";
import { Outlet } from "react-router";
import ScrollToTop from "../Scroll/Scroll";
const Root = () => {
    return (
        <div>
            <Header />
            <NavBar />
            <ScrollToTop />
            <br /><br />
            <Outlet />
            <br /><br />
            <Footer />
        </div>
    );
};

export default Root;