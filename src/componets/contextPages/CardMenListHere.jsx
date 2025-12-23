import { useState } from "react";
import { useCardMens } from "../context/CardMenProvider";
import CardMenItemsDatils from "./CardMenItemsDatils";
import CardModal from "./CardModel";


export default function CardMenListHere() {
    const { cardDatils } = useCardMens();
    const [activeId, setActiveId] = useState(null);

    const activeItem = cardDatils.find(itemsData => itemsData.id === activeId);
    
    return(<>

    <div className="grid grid-cols-1">
        { cardDatils.map((itemsData =>           
        <CardMenItemsDatils
        key={itemsData.id}
        title={itemsData.title}
        image={itemsData.image}
        datils={itemsData.datils}
        wishlist={itemsData.wishlist}
        price={`$${itemsData.price}`}
        items={itemsData.items}
        onWishlist={()=> setActiveId(itemsData.id)}
        />
    ))}

    {
        activeId && (
        <CardModal itemData={activeItem}
        onClose={()=> setActiveId(null)} />
        )
    }
    </div>
    </>);
}