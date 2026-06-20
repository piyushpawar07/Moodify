import {useState } from "react";
import { AuthContext } from "./auth.context";

export const AuthProvider = ({children})=>{

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true) // reason to set value true inside protected component.

    return(
        <AuthContext.Provider value={{user,setUser,loading,setLoading}}>
            {children}
        </AuthContext.Provider>
    )

}