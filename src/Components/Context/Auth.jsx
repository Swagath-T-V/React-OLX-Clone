import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import {auth} from '../../Firebase'


// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export const useUserAuth = () => useContext(AuthContext)

export const AuthProvider = ({children}) => {
    const [user,setUser] = useState(null)
 
    useEffect(()=> {
        const unsubscribe = onAuthStateChanged(auth,(currentUser)=> {
            setUser(currentUser)
        })
        return () => unsubscribe()
    },[])

    return (
        <AuthContext.Provider value={{user}}>
            {children}
        </AuthContext.Provider>
    )
}
