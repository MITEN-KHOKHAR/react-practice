import React from "react";

export default function Tbody({ images, name, summary, priceCal, price, children}) {
    return (<>
        
            <tr>
            <td className="border border-gray-700 p-2">{images}</td>
            <td className="border border-gray-700 p-2">{name}</td>
            <td className="border border-gray-700 p-2">{summary}</td>

            <td className="border border-gray-700 text-center">
                <span className="inline-grid justify-around">
                    <span className="p-1">${price}</span>
                    <span className="p-1 line-through">{priceCal}</span> 
                </span>
            </td>
            <td className="border border-gray-700 p-2">{children}</td>
            </tr>
    </>);
}