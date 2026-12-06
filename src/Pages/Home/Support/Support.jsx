
const Support = () => {

    const features = [
        {
            id: 1,
            title: "Free Shipping",
            description: "Free shipping on all US order or order above $200",
            image: "https://api.iconify.design/lucide/truck.svg?color=%2310b981"
        },
        {
            id: 2,
            title: "24x7 Support",
            description: "Contact us 24 hours a day, 7 days a week",
            image: "https://api.iconify.design/lucide/headphones.svg?color=%2310b981"
        },
        {
            id: 3,
            title: "30 Days Return",
            description: "Simply return it within 30 days for an exchange",
            image: "https://api.iconify.design/lucide/rotate-ccw.svg?color=%2310b981"
        },
        {
            id: 4,
            title: "Payment Secure",
            description: "Secure payment processing available 24/7",
            image: "https://api.iconify.design/lucide/shield-check.svg?color=%2310b981"
        }
    ];

    return (
        <div  className="grid grid-cols-2 gap-4 container mx-auto px-10 justify-between md:grid-cols-4 md:px-20 lg:px-24 ">
            {
                features.map((S) => (
                    <div className="flex items-center flex-col justify-center gap-3 border border-gray-200 w-60 text-center px-4 py-4 rounded-md">
                        <div><img className="w-2xl h-10" src={S.image} alt="" /></div>
                        <div className="text-primary">{S.title}</div>
                        <div className="text-primary">{S.description}</div>
                    </div>
                ))
            }
        </div>
    );
};

export default Support;