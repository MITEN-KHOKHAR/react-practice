import React, { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);
    return (<>
        <h1>{count}</h1>
        <button className="bg-amber-600" onClick={() => setCount(count + 1)}>+</button>
    </>);
}