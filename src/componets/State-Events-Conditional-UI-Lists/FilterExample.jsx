import React, {useState} from "react";

export default function FilterExample() {
    const [search, setSearch] = useState("");
    const useDeferredValue = "";
    const deferred = useDeferredValue(search);
    // console.log(search);
    // console.log(deferred);
        
    return(<>
    <input type="text" className="p-1 border-2" value={search} onChange={e => setSearch(e.target.value)} />
        <p>{search}</p>
        <p>{deferred}</p>
    </>);
}