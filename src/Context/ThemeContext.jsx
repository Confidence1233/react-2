import React, { createContext } from 'react'

export const ThemeContext = createContext ()
 
export const ThemeProvider = ({children}) =>{
const IslightMode = true;
    const User = "peter"
    return(
        <ThemeContext.Provider value={{IslightMode, User}}>
            {children}
        </ThemeContext.Provider>
    )
} 