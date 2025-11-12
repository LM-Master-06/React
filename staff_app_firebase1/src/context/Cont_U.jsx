import { createContext, useState } from "react";


export const userinfo= createContext({

    currentuser:null,
     setcurrentuser:()=>null


})


export function UserProvider({children})
{  
    const [currentuser, setcurrentuser] =useState(null)
   const value ={currentuser, setcurrentuser}
  console.log("in context file currentuser =", currentuser)
return(<userinfo.Provider  value={value}>
{children}

</userinfo.Provider>)

}