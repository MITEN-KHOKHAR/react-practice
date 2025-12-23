import React from "react";

export default function Button({children, onClick, className="", variant ="primary"}) {

    const base ="px-5 py-1";
    const styles = {
        primary: "bg-blue-700 text-white",
        danger : "bg-red-600 text-white",
        success : "bg-green-600 text-white",
        focus : "bg-amber-600 text-white",
        happy : "bg-lime-400 text-black",
        sad : "bg-black text-white",
    };

    return(<>
        <button onClick={() => onClick(variant, className)}
        className={`${base} ${styles[variant]} ${className}`}>
            {children}
        </button>
        </>);
}