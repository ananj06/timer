const timeLeft = 25;
let time = timeLeft * 60;

const timer = document.getElementById('timer');
const start = document.getElementById("start");
const stop = document.getElementById("stop");
const reset = document.getElementById("reset");

let interval;

const updateTimer = () => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    
    timer.innerHTML = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
};

const startTimer = () => {
    if(interval) return;
    interval = setInterval(() => {
        time--;
        updateTimer();

        if(time === 0){
            clearInterval(interval);
            interval = null;
            alert("Time's Up!");
            time = timeLeft * 60;
            updateTimer();
        }
    }, 1000);
};

const stopTimer = () => {
    clearInterval(interval); 
    interval = null;
};

const resetTimer = () => {
    stopTimer();
    time = timeLeft * 60;
    updateTimer();
}

start.addEventListener("click", startTimer);
stop.addEventListener("click", stopTimer);
reset.addEventListener("click", resetTimer);

updateTimer();