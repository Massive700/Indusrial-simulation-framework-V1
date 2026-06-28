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

let position = START;
const speed = 2;
let isRunning = true;

// MILESTONE 5: the machine remembers whether it has already
// reacted to the box currently sitting on the sensor.
let hasBeenDetected = false;

function moveBox(){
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