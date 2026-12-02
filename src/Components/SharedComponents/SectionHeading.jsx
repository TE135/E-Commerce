


const SectionHeading = ({ heading, colorHeading, description }) => {
    // const[CategoryName,setCategoryName] = useState("");
    // const HandleCategory = (name)=>{
    //     setCategoryName(name);
    // }
    // const FilterCategory = CategoryName ? Product.filter((Data)=> Data.category === CategoryName) : Product 
    return (
        <div>
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-4xl">{heading} <span className="text-4xl Primary-Color">{colorHeading}</span> </h2>
                    <p className="text-primary">{description}</p>
                </div>
                {/* <div className="flex gap-8">
                {
                    Category.map((category)=>(
                        <p onClick={()=>HandleCategory(category.name)} className="cursor-pointer">{category.name}</p>
                    ))
                }
            </div> */}
            </div>
        </div>
    );
}

export default SectionHeading;