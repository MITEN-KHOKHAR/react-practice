import { createContext, useContext, useState } from "react"
const CardListContext = createContext();

export const CardListProvider = ({children}) => {
    // const [user, setUser] = useState({ name : "Miten", work : "Full Stack Developer" });

    const [card, setCard] = useState([
        {id : 1,
        image: "./././image/chair1.png",
        title : "Chair 1 Premium",
        desc : "Some quick example text to build on the card's context.",
        price: "129.00",
        btn : "Buy Now"},

        { id : 2,
        image: "./././image/chair5.png",
        title : "Chair 2 Premium",
        desc : "Some quick example text to build on the card's context.",
        price: "109.00",
        btn : "Shop Now"},  
        
        { id : 3,
        image: "./././image/chair1.png",
        title : "Chair 3 Premium",
        desc : "Some quick example text to build on the card's context.",
        price: "109.00",
        btn : "Apply Now"},  
        
        { id : 4,
        image: "./././image/chair4.png",
        title : "Chair 4 Premium",
        desc : "Some quick example text to build on the card's context.",
        price: "90.00",
        btn : "Availble Now"},  
        
        { id : 5,
        image: "./././image/chair5.png",
        title : "Chair 5 Premium",
        desc : "Some quick example text to build on the card's context.",
        price: "85",
        btn : "Shoping Now"},  
        
        { id : 6,
        image: "./././image/chair6.png",
        title : "Chair 6 Premium",
        desc : "Some quick example text to build on the card's context.",
        price: "50",
        btn : "Shop Now"}          
    ])
    
    return(<>
        <CardListContext.Provider value={{ card }}>
            {children}
        </CardListContext.Provider>
    </>)
};

// this is useCustom hook create (useContext)
export const useCardCustomHook = () => useContext(CardListContext);