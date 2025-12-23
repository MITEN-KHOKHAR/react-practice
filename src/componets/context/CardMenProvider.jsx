import { createContext, useContext } from "react";
const MenCartContext = createContext();

export const CardMenProvider = ({children}) => {
    const cardDatils =[
        { id: 1, title: "Apple iPhone XR(Red, 128GB)", image: "./././iphone/iPhone_XR_black-back_09122018.jpg", price : 459.99, datils : "128GB ROM | 15.49 cm(6.1 inch) Display 12MP Real Camera | 7MP Front Camera A12 Bionic Chip Process | Gorailla Glass with high quality display", items: "All items form Mobile points", wishlist : "Add to wishlist",  theme : "dark" },
        { id: 2, title: "Apple iPhone XR8(Black, 108GB)", image: "./././iphone/iPhone_XR_white-back_09122018.jpg", price : 409.99, datils : "108GB ROM | 10.49 cm(5 inch) Display 12MP Real Camera | 7MP Front Camera A12 Bionic Chip Process | Gorailla Glass with high quality display", items: "All items form Mobile points", wishlist : "Add to wishlist",  theme : "white" },
        { id: 3, title: "Apple iPhone R12(Blue, 68GB)",  image: "./././iphone/iphone-17pro-digitalmat-gallery-3-202509.jpg", price : 259.99, datils : "68GB ROM | 12.49 cm(5.5 inch) Display 12MP Real Camera | 7MP Front Camera A12 Bionic Chip Process | Gorailla Glass with high quality display", items: "All items form Mobile points", wishlist : "Add to wishlist",  theme : "success" },
        { id: 4, title: "Apple iPhone XR2(Gray, 58GB)",  image: "./././iphone/iPhone_XR_yellow-back_09122018.jpg", price : 309.99, datils : "58GB ROM | 14.49 cm(5.1 inch) Display 12MP Real Camera | 7MP Front Camera A12 Bionic Chip Process | Gorailla Glass with high quality display", items: "All items form Mobile points", wishlist : "Add to wishlist",  theme : "blue" },
        { id: 5, title: "Apple iPhone X1R(Sky, 256GB)",  image: "./././iphone/iPhone_XR_coral-back_09122018.jpg", price : 159.99, datils : "256GB ROM | 10.49 cm(4.1 inch) Display 12MP Real Camera | 7MP Front Camera A12 Bionic Chip Process | Gorailla Glass with high quality display", items: "All items form Mobile points", wishlist : "Add to wishlist",  theme : "dark" }
    ];

    return(
        <MenCartContext.Provider value={{ cardDatils }}>
        {children}
        </MenCartContext.Provider>
    );
};

// this useCardMens is a custom hook create
export const useCardMens = () => useContext(MenCartContext);