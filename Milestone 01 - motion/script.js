const box = document.querySelector('.box');
const btn = document.getElementById('toggleBtn');
let position = 0;
// pixels per frame
const speed = 2;
// animation starts as Running
let isRunning = true;  
function moveBox(){
if (isRunning) {
position += speed;
// reset position if it goes past the container width (600px-boxwidth = 540px)
if(position > 540){
    position = 0;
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