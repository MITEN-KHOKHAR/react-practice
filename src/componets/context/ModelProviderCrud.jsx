import { createContext, useContext, useState } from "react"
const ModelCrudData = createContext();

export const ModelProviderCrud = ({children}) => {
    const [model, setModel] = useState(null);

    return(<>
        <ModelCrudData value={{model}}>
            {children}
        </ModelCrudData>
    </>);
}
export const useCustomHookModel = () => useContext(ModelCrudData);