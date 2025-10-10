import { useState,createContext } from "react"

//create a context here
const AuthContext=createContext();

const AuthProvider = ({children}) =>{

    const [isLoggedin,setLoggedin]=useState(
        !!localStorage.getItem("accesstoken")
    )
    
    

  return (
    <AuthContext.Provider value={{isLoggedin,setLoggedin}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider;
export {AuthContext};