import { auth, db, configReady } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
document.querySelector("#logoutBtn").onclick=()=>signOut(auth).then(()=>location.href="index.html");
if(!configReady){document.querySelector("#userEmail").textContent="Firebase setup required. See README.md.";}else{onAuthStateChanged(auth,async user=>{if(!user){location.href="login.html";return;}document.querySelector("#userName").textContent=user.displayName||"member";document.querySelector("#userEmail").textContent=user.email||"";const snap=await getDoc(doc(db,"users",user.uid));if(snap.exists())document.querySelector("#planName").textContent=(snap.data().plan||"free").toUpperCase()+" PLAN";});}
