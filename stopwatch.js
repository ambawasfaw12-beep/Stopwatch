
const watch = document.getElementById("watch");
const startBtn = document.getElementById("startbtn");
const stopBtn = document.getElementById("stopbtn");
const resetBtn = document.getElementById("resetbtn");

let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

startBtn.addEventListener("click", () => {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime; //Date.now() return the time in millisecond
        timer = setInterval(update, 10);       
        isRunning = true;
    }
});

stopBtn.addEventListener("click", () => {
    if (isRunning) {
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    watch.textContent = "00:00:00:00";
});

function update() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    const hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    const seconds = Math.floor((elapsedTime / 1000) % 60);
    const milliseconds = Math.floor((elapsedTime % 1000) / 10);

    watch.textContent = `${hours.toString().padStart(2, '0')}:` +
        `${minutes.toString().padStart(2, '0')}:` +
        `${seconds.toString().padStart(2, '0')}:` +
        `${milliseconds.toString().padStart(2, '0')}`;
}

// const watch = document.getElementById("watch")
// const start = document.getElementById("startbtn")
// const stops = document.getElementById("stopbtn")
// const reset = document.getElementById("resetbtn")

// let timer = null
// let starttime = 0
// let elapstime = 0
// let isrunning = false

// start.addEventListener("click", function () {

//     if (!isrunning) {
//         starttime = Date.now() - elapstime
//         timer = setInterval(update, 10)
//         isrunning = true
//     }
// })

// stops.addEventListener("click", function () {
//     if (isrunning) {
//         clearInterval(timer)
//         elapstime = Date.now() - starttime
//         isrunning = false
//     }
// })

// reset.addEventListener("click", function () {
//     clearInterval(timer)
//     starttime = 0
//     elapstime = 0
//     isrunning = false
//     watch.textContentv = `00:00:00:00`

// })

// function update() {
//     const clock = Date.now()
//     elapstime = clock - starttime

//     let hours = Math.floor(elapstime / (1000 * 60 * 60))
//     let minutes = Math.floor(elapstime / (1000 * 60) % 60)
//     let seconds = Math.floor(elapstime / (1000) % 60)
//     let milsecond = Math.floor(elapstime % 1000 / 10)

//     hours = String(hours).padStart(2, "0")
//     minutes = String(minutes).padStart(2, "0")
//     seconds = String(seconds).padStart(2, "0")
//     milsecond = String(milsecond).padStart(2, "0")

//     watch.textContent = `${hours}:${minutes}:${seconds}:${milsecond}`
// }