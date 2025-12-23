import {useState, useTransition} from "react";

export default function FilterExample() {
const products = ["Apple", "Banana", "Orange"];

const [query, setQuery] = useState("");
const [list, setList] = useState(products);
const [pending, startTransition] = useTransition();

function search(e) {
  const v = e.target.value;
  setQuery(v);
  startTransition(() =>
    setList(products.filter(p => p.toLowerCase().includes(v.toLowerCase())))
  );
}        
    return(<>
<input value={query} className="p-2 border-2" onChange={search} />
{pending && "Loading..."}
{list.map(i => <p>{i}</p>)}

    </>);
}