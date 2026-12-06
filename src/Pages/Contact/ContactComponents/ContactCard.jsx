

const ContactCard = ({Title,ContactAddress,Logo}) => {
    return (
        <div>
            <div className="rounded-xl bg-white text-black w-96 shadow-sm mx-auto">
                <div className="flex justify-center mt-2 py-4">
                    <p className="text-4xl">{Logo}</p>
                </div>
                <div className="card-body items-center text-center">
                    <h2 className="card-title">{Title}</h2>
                    
                    <div className="card-actions">
                        {ContactAddress}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactCard;