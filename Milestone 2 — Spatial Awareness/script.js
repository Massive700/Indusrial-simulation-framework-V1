const START = 0;
const SENSOR_A = 200;
const DIVERTER = 450 ; 
const SENSOR_B = 700;
const EXIT = 900;

const box = document.querySelector('.box');
const btn = document.getElementById('toggleBtn');

// The box now starts at a known geographical location

let position = START;
// pixels per frame
const speed = 2;
// animation starts as Running
let isRunning = true;  

// The physical loop
function moveBox(){
if (isRunning) {
position += speed;
// reset position if it goes past the container width (600px-boxwidth = 540px)
if(position > EXIT){
    position = START;
}
box.style.left = position + 'px';
}  
requestAnimationFrame(moveBox);
}
// togglelogic
btn.addEventListener('click',()=>{
isRunning = !isRunning; 
});
// starting the animation
requestAnimationFrame(moveBox);