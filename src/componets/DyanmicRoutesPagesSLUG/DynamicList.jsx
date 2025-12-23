 import { Link } from "react-router-dom";

const DynamicList = () => {
    const productsData = [
        { id: 1, name : "T-Shirt", slug : "t-shirt" },
        { id: 2, name : "Shoese", slug : "shoese" },
        { id: 3, name : "Cap", slug: "cap" }
    ];

    return(<>
        <div>
            <h1>Product List</h1>
            {
            productsData.map((item) => 
            (<div className="p-2 bg-sky-600 m-2 w-20 text-white" key={item.id}>
                <Link to={`/product/${item.id}/${item.slug}`}> {item.name} </Link>
            </div>))
            }
        </div>
    </>);
}

export default DynamicList;