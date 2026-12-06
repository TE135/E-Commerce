


const SectionHeading = ({ heading, colorHeading, description }) => {
    
    return (
        <div>
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-4xl text-black">{heading} <span className="text-4xl Primary-Color">{colorHeading}</span> </h2>
                    <p className="text-primary">{description}</p>
                </div>
                
            </div>
        </div>
    );
}

export default SectionHeading;