import React from "react"
import Tbody from "./Tbody"
import Button from "./Button"
import FilterCheckBox from "./FilterCheckBox";

export default function ProductListPropsDriling() {

    let checkPrint = (variant) => {
        alert(`You are Click in - Variant : ${variant}`);
    };

    return (<>
        <div className="bg-gray-300 w-screen h-screen">

            <div className="mx-20">
                
                <div className="pt-5 flex justify-between font-semibold">
                    <span className="pb-3 text-2xl">Shop</span>
                    <div className="">
                        <p className="text-xl">Filter by price</p>
                        <span className="block justify-center mb-2">
                            <input type="range" name="volume" min="0" max="100" className="mt-3" />
                        </span>

                        <span className="flex gap-2 items-center">
                            <button className="bg-gray-500 px-3 py-1 text-gray-300 text-sm flex">Filter</button>
                            <span className="text-gray-600 text-[0.7rem]">Price : $0-$90</span>
                        </span>
                    </div>
                </div>


                <div className="flex justify-between">
                    <span className="flex gap-3 h-fit ml-0 rounded-lg">
                        <label className="m-2 h-fit">Search</label>
                        <input type="text" name="search" className=" bg-white px-15 shadow border-0 inset-shadow-sm" />
                        <button className="bg-gray-800 px-5 text-white rounded-none">Reset</button>
                    </span>
                </div>

                <div className="flex justify-between mt-6">
                    <table className="table-auto w-[80%] text-center">
                        <thead>
                            <tr className="border border-gray-800 border-b-2">
                                <th className="p-3 border border-gray-700">Image</th>
                                <th className="p-3 border border-gray-700">Name</th>
                                <th className="p-3 border border-gray-700">Summary</th>
                                <th className="p-3 border border-gray-700">Price</th>
                                <th className="p-3 border border-gray-700">Buy</th>
                            </tr>
                        </thead>

                        <tbody>
                            <Tbody images="./a1.jpg" name="Album" summary="This is simple,virtual product" priceCal="$5.00" price="15.00" addBtnCart="Add to cart">
                                <Button variant="primary" onClick={checkPrint}>Add to Cart</Button>
                            </ Tbody>

                            <Tbody images="./a2.jpg" name="Beanie" summary="This is simple product" priceCal="$20.00" price="18.00">
                                <Button variant="danger" onClick={checkPrint}>Add to Cart</Button>
                            </ Tbody>

                            <Tbody images="./a3.jpg" name="Belt" summary="This is a simple product." priceCal="$18.00" price="16.00">
                                <Button variant="success" onClick={checkPrint}>Add to Cart</Button>
                            </Tbody>

                            <Tbody images="./a4.jpg" name="Cap" summary="This is a simple product." priceCal="$18.00" price="16.00">
                                <Button variant="happy" onClick={checkPrint}>Add to Cart</Button>
                            </Tbody>

                            <Tbody images="./a5.jpg" name="Hoodie with Logo" summary="This is a simple product." price="45.00">
                                <Button variant="sad" onClick={checkPrint}>Add to Cart</Button>
                            </Tbody>

                            <Tbody images="./a6.jpg" name="Hoodie with Zipper" summary="This is a simple product." price="45.00">
                                <Button variant="success" onClick={checkPrint}>Add to Cart</Button>
                            </Tbody>

                        </tbody>
                    </table>



                    <div className="w-[18%]">
                        <h1 className="text-2xl pb-2 font-semibold">Filter by</h1>

                        <FilterCheckBox colName="Blue" numCount="3"></FilterCheckBox>
                        <FilterCheckBox colName="Green" numCount="2"></FilterCheckBox>
                        <FilterCheckBox colName="Salmon" numCount="1"></FilterCheckBox>
                        <FilterCheckBox colName="Orange" numCount="1"></FilterCheckBox>
                        <FilterCheckBox colName="Pink" numCount="1"></FilterCheckBox>
                        <FilterCheckBox colName="Magenta" numCount="3"></FilterCheckBox>
                        <FilterCheckBox colName="Purple" numCount="1"></FilterCheckBox>
                        <FilterCheckBox colName="Red" numCount="2"></FilterCheckBox>
                        <FilterCheckBox colName="Yellow" numCount="2"></FilterCheckBox>
                        <FilterCheckBox colName="Gray" numCount="2"></FilterCheckBox>
                        <FilterCheckBox colName="Light Blue" numCount="1"></FilterCheckBox>                                                                                                                                                                                                                        
                    </div>

                </div>{/* <!--flex justify-between mt-6 --> */}
            </div>{/* <!--end of mx 10--> */}
        </div>
    </>)
}