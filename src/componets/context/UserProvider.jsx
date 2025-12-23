import { useState } from 'react';
import { UserContext } from './UserContext';

export default function UserProvider({children}) {
    const [user, setUser] = useState({
        name : "Miten",
        age : 22,
        role : "Full Stack Developer",
    });

    return(<>
        <UserContext.Provider value={{ user }}>
            {children}
        </UserContext.Provider>
    </>);
}