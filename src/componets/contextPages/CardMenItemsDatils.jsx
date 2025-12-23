export default function CardMenItemsDatils({title, image, variant ="black", items, price, datils, wishlist, onWishlist }) {

    return(<>
    <div className={`p-1 relative z-0 mt-2 mx-20 rounded ${variant === "dark" ? "bg-gray-800 text-white" : "bg-white text-black"}`}>
        <div className="grid grid-flow-col gap-3 justify-center rounded-lg p-2 bg-gray-300">
            <img src={image} className="w-30 p-2 grid col-span-0 rounded-md bg-white" />            
            <p className="text-lg font-bold grid grid-cols-1 col-span-2 border-0 text-blue-900">{title}</p>

            <div className="grid col-span-1 border-0">
            <p className="text-sm">{datils}</p>
            </div>

            <div className="grid grid-cols-0 border-0">
            <p className="text-sm">{items}</p>
            </div>           

            <div className="grid grid-cols-1 col-span-2 text-right border-0">
            <p className="text-lg font-bold">{price}</p>
            <p className="text-2xl text-amber-800">* * * * *</p>

            <div className="grid-rows-5">
            <button className="text-white rounded bg-black p-2 w-auto h-auto" onClick={onWishlist}>{wishlist}</button>
            </div>

            </div>
        </div>
    </div>
    </>);
}