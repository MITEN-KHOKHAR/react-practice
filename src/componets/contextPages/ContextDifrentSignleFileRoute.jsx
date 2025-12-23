import { useContext } from 'react';
import { UserContext } from '../context/UserContext';

export default function Home() {
    const { user } = useContext(UserContext)
    return(<>
        <h1>User Name : {user.name}</h1>
        <h1>User Age : {user.age}</h1>
        <h1>User Works : {user.role}</h1>
    </>);
}