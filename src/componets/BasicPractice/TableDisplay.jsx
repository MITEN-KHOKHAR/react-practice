import React, { useState, useEffect } from "react";

export default function TableDisplay ({dataShowTable}) {
  const [display, setDisplay] = useState([]);

  useEffect(()=>{
    fetch("http://localhost:3000/crudImg")
    .then(res => res.json())
    .then(data => setDisplay(data))
    .catch((error) => console.log(error))
  },[]);

    return(<>
    <div className="flex justify-around mt-4 mb-5">
      <table className="table-auto border-2 text-center">

        <thead>
          <tr className="border-2">
            <th className="border-2 p-2">Name</th>
            <th className="border-2 p-2">Last</th>
            <th className="border-2 p-2">Number</th>
            <th className="border-2 p-2">Age</th>
            <th className="border-2 p-2">Gender</th>
            <th className="border-2 p-2">Category</th>
            <th className="border-2 p-2">Image</th>
          </tr>
        </thead>

        <tbody className="">
            {
              display.map((item, index) => 
               ( <tr className="border-2">
                <td key={index} className="border-2 p-2">{item.firstName ? item.firstName : <><p>No Data</p></>}</td>
                <td key={index} className="border-2 p-2">{item.lastName ? item.lastName : <><p>No Data</p></>}</td>
                <td key={index} className="border-2 p-2">{item.number ? item.number : <><p>No Data</p></>}</td>
                <td key={index} className="border-2 p-2">{item.age ? item.age : <><p>No Data</p></> }</td>
                <td key={index} className="border-2 p-2">{item.gender ? item.gender :<><p>No Data</p></>}</td>
                <td key={index} className="border-2 p-2">{item.category ? item.category : <><p>No Selected Category</p></>}</td>
                <td key={index} className="border-2 p-2">{item.image ? <img src={item.image} alt={item.image} className="h-10 p-2" /> : <><p>Sorry, No Images</p></> }</td>
                </tr>
                ))
            }
        </tbody>
      </table>
    </div>
    </>);
}