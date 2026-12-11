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

const themeButton = document.getElementById("theme");
const themeList = document.getElementById("theme-list");

themeButton.addEventListener("click", (event) => {
    event.stopPropagation();
    themeList.classList.toggle("open");
});

// close the list when clicking anywhere outside it
document.addEventListener("click", (event) => {
    if (!themeList.contains(event.target)) {
        themeList.classList.remove("open");
    }
});

updateTimer();
// switch themes: mint choco is the default, other themes add a class to <body>
document.getElementById("mint-choco").addEventListener("click", () => {
    document.body.className = "";
    themeList.classList.remove("open");
});

document.getElementById("strawberry-cream").addEventListener("click", () => {
    document.body.className = "strawberry-cream";
    themeList.classList.remove("open");
});

document.getElementById("blueberry-butter").addEventListener("click", () => {
    document.body.className = "blueberry-butter";
    themeList.classList.remove("open");
});
