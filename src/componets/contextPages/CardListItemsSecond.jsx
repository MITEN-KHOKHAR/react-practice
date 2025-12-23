import React from "react"
import { useCardCustomHook } from "../context/CardListProvider"
import CardListClone from "./CardListClone"

export default function CardListItemsSecond() {
    const { card } = useCardCustomHook();

    return(<>
        {/* <h1>Hello... { user.name }</h1> */}
        {/* <h1>User Works : {user.work}</h1> */}

        <div className="m-5">
        {card.map((item) => (
            <CardListClone 
                id={item.id}
                image={item.image}
                title={item.title}
                desc={item.desc}
                price={`$${item.price}`}
                btn={`${item.btn}`}
                />
            ))}
        </div>

        
    </>)
}