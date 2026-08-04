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

// MILESTONE 6: show the box's information once. It never changes
// for this box, so there's no need to update it every frame.
boxInfo.textContent = 'Destination: ' + destination;

// MILESTONE 7: the first decision. This function answers a question
// that "destination" alone does not answer: is this destination
// currently one the controller is allowed to send a box to?
// It does NOT move anything, log anything, or touch the DOM.
// It only decides.
function decideRouting(){
    if (destination === 'EXIT_LANE') {
        return 'ALLOW';
    } else {
        return 'REJECT';
    }
}

// MILESTONE 8: the command layer. This is a separate step from deciding.
// It takes a decision IN as a parameter — it does not reach out and
// call decideRouting() itself, so it has no idea where the decision
// came from or how it was made. It only knows how to turn a decision
// into something the machine could act on.
function getCommand(decision) {
    if (decision === 'ALLOW') {
        return 'CONTINUE';
    } else if (decision === 'REJECT') {
        // Honest placeholder: a decision was made, but there is no
        // diverter yet to actually carry it out.
        return 'UNHANDLED_REJECT';
    }
}

// MILESTONE 11: moveBox is back to doing exactly what its name says.
// Movement only — no sensing, no decision, no command.
function moveBox(){
    if (isRunning) {
        position += speed;
        if (position > EXIT){
            position = START;
        }
        box.style.left = position + 'px';
    }
}

// MILESTONE 11: this is the new responsibility — running one complete
// cycle of the controller. It doesn't know or care that the physical
// machine happens to be a conveyor; it just runs the sequence:
// decide, command, execute the physical step, sense, remember, repeat.
function runControlCycle(){
    const routingDecision = decideRouting();
    const theCommand = getCommand(routingDecision);

    moveBox();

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

    requestAnimationFrame(runControlCycle);
}

btn.addEventListener('click', () => {
    isRunning = !isRunning;
});

requestAnimationFrame(runControlCycle);