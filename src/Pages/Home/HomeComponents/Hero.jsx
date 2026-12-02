import hero from "../../.././assets/Images/hero.png"
const Hero = () => {
    return (
        <div className="relative w-full h-[360px] sm:h-[460px] md:h-[540px] lg:h-[620px] overflow-hidden">
          <div
        style={{ backgroundImage: `url(${hero})` }}
        className="w-full h-full bg-cover bg-center sm:bg-right bg-no-repeat px-4 sm:px-8 md:px-14 lg:px-24"
    >
                <div className="flex flex-col justify-center py-20 my-auto h-full items-start gap-3">
                    <p className="text-emerald-600 text-xl md:text-2xl lg:text-3xl">70% Off For This Winter</p>
                    <div>
                        <p className="text-cyan-800 text-3xl md:text-4xl lg:text-5xl">Bigest Sale For Winter
                        </p>
                        <p className="text-cyan-800 text-3xl md:text-4xl lg:text-5xl">Man & Woman</p>
                    </div>
                    
                    <button className="bg-emerald-400 text-amber-50 px-4 py-2 btn">Shop Now</button>
                </div>
            </div>
        </div>
    );
};

export default Hero;