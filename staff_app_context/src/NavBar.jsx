
import { useContext } from "react";
import { Outlet,Link } from "react-router-dom";
import { userinfo } from "./context/Cont_U";

function NavBar(){
   const {currentuser}=useContext(userinfo)
   console.log("in Navbar currentuser =",currentuser)
return(
<div className="Nav">
 <Link to= '/'>
 Home
 </Link>
 <Link to= '/about'>
 About
 </Link>
 <Link to= '/contact'>
 Contact
 </Link>
  <Link to= '/login'>
 Login
 </Link>


<h1>Hi {currentuser}</h1>

 </div>
)


}
export default NavBar;