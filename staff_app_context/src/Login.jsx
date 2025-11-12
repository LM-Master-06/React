import Button from "./Button";
import Input from "./Input";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import './header.css'
import { signinwithGoogle, createUserDoc,loginwithemailandpassword} from "./utils/firebase";
import { userinfo } from "./context/Cont_U";

function Login(){


      const {currentuser, setcurrentuser}=useContext(userinfo)

let [contact, setcontact] =useState({
 email:'',
 password:''
})
const {email,password} =contact

async function usersignin(){

try{

   const {user} =await loginwithemailandpassword(email,password);
   console.log("in login component",user);
   setcurrentuser(user.email)

}
catch(error){

    console.log(" error in user login", error);
}

}



 async function userlogin(){
const {user} =  await signinwithGoogle();
console.log("inlogin",user)
const r= createUserDoc(user)


}







// //... spread operator

// const a =['this','is','sit313']
// const b= [...a,'at','deakin']
// console.log(a)
// console.log(b)
// console.log(...a)

// //
//  const profile={
//    firstname:'abc',
//    uni:"chitkara"
//  }
//  const info={
//     ...profile,
//     city:'CHD'
//  }
// console.log(info)





function handleChange(event){

 const{name,value} = event.target
 
  
 setcontact((preValue)=>{
    return{
        ...preValue,
        [name] : value
    }
 })



}
    




return(
<div className="head">  

<Input  
name ='email'
type="email"
placeholder="email"
onChange={handleChange}
/>
<br></br>
<br></br>
<Input  
name='password'
type="password"
placeholder="password"
onChange={handleChange}
/>
<br></br>
<br></br>
<button 
onClick ={usersignin}
type='submit' >
    Login
</button>
 


<br></br>
<br></br>
<Button 
onClick={userlogin}
type='submit'
text='Continue with Google'
/>

<br></br>
<br></br>
<Link to='/signup' style={{color:'white'}}>
Signup
</Link>
</div> 

)

}
export default Login;