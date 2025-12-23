import React,{useState} from "react";

export default function ShowHideTerneryOperater() {
    const [password, setPassword] = useState("");
    const [show, setShow] = useState(false)

    return(<>
    <input type={show ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value) } className="p-1 border-2" placeholder="Enter your password" />

    <button onClick={() => setShow(!show)} className="bg-amber-500 m-5">{password ? "Hide" : "Show"}</button>
    <input value={show ? show : password } readOnly />
    </>);
}