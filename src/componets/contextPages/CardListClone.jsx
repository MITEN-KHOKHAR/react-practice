export default function CardListClone({
    image, 
    title,
    desc, price,
    bg="bg-gray-500", 
    titleColor ="text-white",
    btnBg = "bg-white",
    btnColor ="text-white",
    className = "",
    children 
    }) {
        
    return(<>
            <div className={`w-[70%] m-auto items-center ${className}`}>
                <div className={`grid grid-flow-col border justify-center gap-5 p-3 rounded-lg text-white bg-gray-500 ${bg}`}>

                    <div className="grid justify-center border-0">
                        <img src={image} className="h-25 p-2 bg-white rounded-lg" />
                    </div>

                    <div className="grid grid-rows-1 grid-cols-1 align-bottom border-0">
                        <h1 className="pl-0 pt-2 text-lg">{title}</h1>
                        <p className="grid">{desc}</p>
                    </div>

                        <div className="grid-rows-[auto_auto] items-end justify-center border-0">

                        <div className="grid grid-cols-1 border-0 items-center p-4">
                        <p className="text-right">{price}</p>
                        </div>

                        {/* <button className="bg-white col-span-2 rounded-lg p-2 text-black">Buy Now</button> */}
                                                
                        </div>
                </div>
            </div>        
        </>);
}