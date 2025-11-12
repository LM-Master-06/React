
import { useContext } from "react"
import Card from "./Card"
import './Cardlist.css'
import { StaffContext } from "./context/Staff_context"
// import stafflist from "./stafflist"

function Cardlist(props)
{

   const {staff}=useContext(StaffContext)
   const filteredstaff= staff.filter(function cardcomponent(staff){
  return(staff.name.toLowerCase().includes(props.searchstaff.toLowerCase()) )

   })


return(
    <div className='row'>

        
      {filteredstaff.map(function cardcomponent(staff)
          {
  return <Card
  key={staff.key}
   image = {staff.image}
   name = {staff.name}
   position={staff.position}
   />

})}
  
   
 </div>


)
   

}
export default Cardlist