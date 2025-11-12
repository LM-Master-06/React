import { Children, createContext, useEffect, useState } from "react";
import stafflist from "./stafflist";
import {addstaffdatainfirestore} from '../utils/firebase' 
export const StaffContext = createContext({
staff:[]
})


export function Staffprovider({children}){

 const [staff, setstaff] =useState(stafflist)
 const value ={staff, setstaff}

// useEffect(()=>{
// addstaffdatainfirestore('Staff_List',staff)

// }, [] )

//  console.log(staff)
return(<StaffContext.Provider  value={value}>
    {children}
</StaffContext.Provider>)

}