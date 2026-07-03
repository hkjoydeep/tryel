// ===== Firebase Imports =====
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getDatabase,
ref,
set,
onValue,
remove,
onDisconnect
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";


// ====== PASTE YOUR FIREBASE CONFIG HERE ======
const firebaseConfig = {
  apiKey: "AIzaSyDILpX6NJzuT_xPrl48gMgCUcMrugxw7Uo",
  authDomain: "game-3fc85.firebaseapp.com",
  projectId: "game-3fc85",
  storageBucket: "game-3fc85.firebasestorage.app",
  messagingSenderId: "299151933218",
  appId: "1:299151933218:web:ed5aeaec171f89c0592f7b"
};


// ===== Initialize =====

const app = initializeApp(firebaseConfig);

const db = getDatabase(app);


// ===== Game =====

const game=document.getElementById("game");

const id="player_"+Math.random().toString(36).substr(2,9);

let x=Math.floor(Math.random()*600);
let y=Math.floor(Math.random()*350);

const speed=8;


// Create own player

set(ref(db,"players/"+id),{

x,
y

});

onDisconnect(ref(db,"players/"+id)).remove();


// Keyboard

document.addEventListener("keydown",(e)=>{

switch(e.key){

case"ArrowUp":
y-=speed;
break;

case"ArrowDown":
y+=speed;
break;

case"ArrowLeft":
x-=speed;
break;

case"ArrowRight":
x+=speed;
break;

default:
return;

}

x=Math.max(0,Math.min(670,x));
y=Math.max(0,Math.min(420,y));

set(ref(db,"players/"+id),{

x,
y

});

});


// Render Players

const playersRef=ref(db,"players");

onValue(playersRef,(snapshot)=>{

document.querySelectorAll(".other").forEach(e=>e.remove());

const data=snapshot.val();

if(!data)return;

for(const pid in data){

const p=data[pid];

if(pid===id){

const me=document.getElementById("me");

me.style.left=p.x+"px";

me.style.top=p.y+"px";

}else{

const div=document.createElement("div");

div.className="player other";

div.style.left=p.x+"px";

div.style.top=p.y+"px";

game.appendChild(div);

}

}

});