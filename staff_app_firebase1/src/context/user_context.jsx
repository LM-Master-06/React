import { useState } from "react";
import { createContext } from "react";


export const userinfo = createContext({
  currentuser:null,
  setcurretuser:()=>null  


})

export function UserProvider({children}){

const [currentuser, setcurretuser] =useState(null)
const value ={currentuser, setcurretuser}
console.log(value)

    return<userinfo.Provider  value={value}>

        {children}
    </userinfo.Provider>


}