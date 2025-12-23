import React,{useState} from "react";

export default function EventsClick() {
    const [name, setName] = useState("");
    
    const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
    };

    return(<>
    {/* <button onClick={() => alert("Clicked!")}>Click</button> */}
    {/* <p>{name}</p>
    <input 
    className="border-gray-900"
    value={name}
    onChange={(e) => setName(e.target.value)}
    /> */}

    <form onSubmit={handleSubmit}>
    <button>Submit</button>
    </form>

    </>);
}