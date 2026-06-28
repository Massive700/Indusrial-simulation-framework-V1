const START = 0;
const SENSOR_A = 200;
const DIVERTER = 450 ; 
const SENSOR_B = 700;
const EXIT = 900;

const box = document.querySelector('.box');
const btn = document.getElementById('toggleBtn');
const SensorAMark = document.getElementById('mark-sensor-a');
const eventStatus = document.getElementById('eventStatus');

// The box now starts at a known geographical location

let position = START;
// pixels per frame
const speed = 2;
// animation starts as Running
let isRunning = true;  


// MILE STONE 4 : THE MACHINE NEEDS TO REMEMEBER LAST FRAME'S CONDITION
// TO TELL 'JUST HAPPENED' APART FROM 'STILL HSPPENING' 
let wasOnSensorA = false; 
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

// MILE-STONE 4 : CONDITION VS EVENT
// 'isOnSensorA' is acondition-true for many frames in a row\
const isOnSensorA = position >= SENSOR_A;

// The event is the transition: it was false now its true
if(isOnSensorA && !wasOnSensorA){
    eventStatus.textContent = 'Sensor A: Triggered';
    SensorAMark.classList.add('triggered');
}
if(!isOnSensorA && wasOnSensorA){
    eventStatus.textContent = 'Sensor A: idle';
    SensorAMark.classList.remove('triggered');
}
// REMEMBER THIS FRAME'S CONDITION SO NEXT FRAME CAN COMPARE IT
wasOnSensorA = isOnSensorA;


requestAnimationFrame(moveBox);
}
// togglelogic
btn.addEventListener('click',()=>{
isRunning = !isRunning; 
});
// starting the animation
requestAnimationFrame(moveBox);