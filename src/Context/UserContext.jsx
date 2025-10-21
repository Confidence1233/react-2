import { createContext } from "react";

 export const UserContext = createContext ();

 export const UserProvider = ({ children }) => {
    const FetchUserData = () => {
        const res = fetch("https://randomuser.me/api/")

        res
           .then ((itm) => itm.json())
           .then ((json) => {
            console.log(json);
           });
    };

    return (
        <UserContext.Provider value={{ FetchUserData }}>
            {children}
        </UserContext.Provider>
    )
}