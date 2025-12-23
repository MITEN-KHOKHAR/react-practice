export default function CardModal({itemData, onClose}) {

    return(<>
           <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 transition-shadow transform-gpu">
      <div className="bg-white p-5 rounded w-[60%] relative">
        <button
          className="absolute top-2 right-2 bg-black text-white px-2 rounded"
          onClick={onClose}
        >
          X
        </button>

        <div className="grid grid-flow-col gap-4">
          <img src={itemData.image} className="w-40 rounded" />

          <div>
            <h2 className="text-xl font-bold">{itemData.title}</h2>
            <p>{itemData.datils}</p>
            <p className="pt-3 pb-2 font-bold">{itemData.items}</p>
            <p className="font-bold mt-2">${itemData.price}</p>
          </div>
        </div>

      </div>
    </div>
    </>);
}