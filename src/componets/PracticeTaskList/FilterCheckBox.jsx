import React from "react";

export default function FilterCheckBox({colName, numCount}) {
return(<>
    <div className="flex justify-between gap-2 m-1">
        <label className="flex gap-2 justify-around"><input type="checkbox" name="blue" className="bg-gray-500 border" /><span className="text-gray-700">{colName}</span></label>
        <span className="flex"><span className="text-gray-700">({numCount})</span></span>
    </div>
</>);
}