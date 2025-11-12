import { initializeApp } from "firebase/app";
import { getAuth,signInWithPopup, GoogleAuthProvider,createUserWithEmailAndPassword,signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc, collection, writeBatch } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDcnMTUe3Y9fiG0KEOW1cy0wZUZWE6Kv88",
  authDomain: "x2staffapp.firebaseapp.com",
  projectId: "x2staffapp",
  storageBucket: "x2staffapp.firebasestorage.app",
  messagingSenderId: "884867422101",
  appId: "1:884867422101:web:8b1d30d607e1fb06f1c89c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const provider = new GoogleAuthProvider();
provider.setCustomParameters
({prompt:'select_account'})


export const auth= getAuth();

export const signinwithGoogle =()=>signInWithPopup(auth,provider);


export const signupwithemailandpassword= async(email,password)=> 
  createUserWithEmailAndPassword(auth, email, password);

export const loginwithemailandpassword = async(email,password)=> 
  signInWithEmailAndPassword(auth, email, password)


export const db = getFirestore();


export async function addstaffdatainfirestore(collectionname, objectstoadd){

  const collectionref =collection(db,collectionname )
 const batch =writeBatch(db)
objectstoadd.forEach((object)=>{
 const docref = doc(collectionref, object.name )
 batch.set(docref,object );
})
await batch.commit();
console.log("data is written in firestore")
}





















export const  createUserDoc = async (userAuth,otherInfo={})=>{

   const userDocRef=   doc(db,'users', userAuth.uid )

  console.log("in firebase",userDocRef)

 const userSnapshot = await getDoc(userDocRef)
  
   console.log("in firebase",userSnapshot)
  console.log(userSnapshot.exists())

  if(!userSnapshot.exists()){
  const {displayName,email}= userAuth;
  const createdat = new Date();
  try{
    console.log(displayName,email,createdat, otherInfo )
    await setDoc(userDocRef, {displayName,email,createdat, ...otherInfo} )
  }
  catch(error){
 console.log("error in creating", error.message);

  }

} // if condition close


return userDocRef;



  }















    

