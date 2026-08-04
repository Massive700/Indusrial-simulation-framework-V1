const START = 0;
const SENSOR_A = 200;
const DIVERTER = 450;
const SENSOR_B = 700;
const EXIT = 900;
const BOX_WIDTH = 60;

const box = document.querySelector('.box');
const btn = document.getElementById('toggleBtn');
const sensorAMark = document.getElementById('mark-sensor-a');
const eventStatus = document.getElementById('eventStatus');
const boxInfo = document.getElementById('boxInfo');

let position = START;
const speed = 2;
let isRunning = true;


// MILESTONE 6: the box now carries information, not just position.
// destination answers "what should happen to this box," not "where is it."
// EXIT (900) is still just a coordinate — reusing it here would make
// destination a second name for geometry, not real information.

let destination = 'EXIT_LANE';


// MILESTONE 5: the machine remembers whether it has already
// reacted to the box currently sitting on the sensor.
let hasBeenDetected = false;



// MILESTONE 6 :THIS SHOWS THE BOX'S INFORMATION ONCE.IT NEVER CHANGES 
// FOR THIS BOX, SO THERE'S NO NEED TO UPDATE IT EVERY FRAME
boxInfo.textContent = 'Destination: ' + destination ;

// MILESTONE 7: THE 1ST DECISION. THIS FUNCION ANSWERS A QUESTION THAT 'destination' ALONE
// DOES NOT ANSWER: IS THE destination 
// CURRECTLY ONE THE CONTROLLER IS ALLOWED TO SEND A BOX TO?
// IT DOES NOT MOVE ANYTHING ,LOG ANTHING,OR TOUCH THE DOM.
// IT ONLY DECIDES
function decideRouting(){
    if(destination=== 'EXIT_LANE'){
        return 'ALLOW';
    }else{
        return 'REJECT';
    }
}



// MILESTONE 8 : THE COMMAND LAYER.THIS IS A SEPARATE STEP FROM DECIDING
// IT TAKES DECISION IN AS A PARAMETER:IT DIDNT REACH OUT AND CALL decideRouting() ITSELF
// SO IT HAS NO IDEA WHERE THE DECISION CAME FROM / HOW IT WAS MADE. IT ONLY KNOWS HOW TO TURN
// A DECICION INTO SOMETHING THE MACHINE COULD ACT ON

function getCommand(decision){
    if (decision==='ALLOW'){
        return 'CONTINUE';
    }else if (decision === 'REJECT'){
        return 'UNHANDLED_REJECT';
    }
}



function moveBox(){
    // MILESTONE 10: ONE CONTROL CYCLE,IN ORDER
    // DECIDE AND COMMAND NOW RUN EVERY FRAME-THE SAME FREQUENCY
    // AS EVERYTHING ELSE- INSTEAD OF ONCE A PAGE LOAD
    const routingDecision = decideRouting();
    const theCommand = getCommand(routingDecision);
    
    if (isRunning) {
        position += speed;
        if (position > EXIT){
            position = START;
        }
        box.style.left = position + 'px';
    }

    // MILESTONE 5: the box is "on" the sensor for the whole window
    // where any part of it overlaps the sensor point —
    // from first touch (right edge reaches SENSOR_A)
    // to full clearance (left edge reaches SENSOR_A).
    const isOnSensorA = (position + BOX_WIDTH >= SENSOR_A) && (position < SENSOR_A);

    if (isOnSensorA && !hasBeenDetected) {
        // First time we've seen this box on the sensor. React once.
        eventStatus.textContent = 'Sensor A: TRIGGERED';
        sensorAMark.classList.add('triggered');
        hasBeenDetected = true;
    }

    if (!isOnSensorA && hasBeenDetected) {
        // The box has fully cleared. Forget, so the next box can trigger again.
        eventStatus.textContent = 'Sensor A: idle';
        sensorAMark.classList.remove('triggered');
        hasBeenDetected = false;
    }

    requestAnimationFrame(moveBox);
}

btn.addEventListener('click', () => {
    isRunning = !isRunning;
});

requestAnimationFrame(moveBox);