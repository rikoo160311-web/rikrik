// =========================
// FILE : script.js
// =========================

// SCROLL
function scrollAbout(){

  document
  .getElementById("about")
  .scrollIntoView({
    behavior:"smooth"
  });

}

// THEME
function changeTheme(){
  document.body.classList.toggle("light");
}

// 3D CARD
const card =
document.getElementById("card");

document.addEventListener("mousemove",
(e)=>{

  let x =
  (window.innerWidth / 2 - e.pageX) / 25;

  let y =
  (window.innerHeight / 2 - e.pageY) / 25;

  card.style.transform =
  `rotateY(${x}deg)
   rotateX(${-y}deg)`;

});

// CURSOR
const cursor =
document.querySelector(".cursor");

document.addEventListener("mousemove",
(e)=>{

  cursor.style.left =
  e.clientX + "px";

  cursor.style.top =
  e.clientY + "px";

});

// MOBILE MENU
const menuBtn =
document.getElementById("menuBtn");

const menu =
document.getElementById("menu");

menuBtn.onclick = ()=>{

  menu.classList.toggle("active");

}