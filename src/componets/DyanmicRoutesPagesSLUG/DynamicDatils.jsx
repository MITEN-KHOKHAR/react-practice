// id match + api calling
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "./Services/Api";
import { Link } from "react-router-dom";

const DynamicDatils = () => {
    const { slug, id } = useParams(); // id url fetch
    const [product, setProduct] = useState(null);
    
    // const slugid = slug.split("-").pop();

    useEffect(()=> {
        if(!id) return; 
        console.log("url clicked", id);
        
        getProductById(id)
        .then((data)=>{ setProduct(data) })
        .catch((er)=> console.error(er));
    },[id]);

    if(!product) return <h1>Loading...</h1>;

    return(
    <div className="">
    <h2>Product Datils</h2>
        <p>ID : {product.id}</p>
        <p>Title : {product.title}</p>
        <button className="btn bg-cyan-900 px-5 py-2 m-2 rounded text-white">
        <Link to="/">Back</Link></button>
    </div>);
}

export default DynamicDatils;