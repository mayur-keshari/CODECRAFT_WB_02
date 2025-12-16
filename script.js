const display = document.getElementById("display");
const laplist = document.getElementById("laps")
let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = 0;

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timer = setInterval(Update, 10);
        isRunning = true;
    }
}

function stop() {
    if(isRunning){
        clearInterval(timer);
        elapsedTime = Date.now() - startTime;
        isRunning = false;
    }

}

function reset() {
     clearInterval(timer);
     startTime = 0;
     isRunning = 0;
     elapsedTime = 0;
     display.textContent = "00:00:00:00"
}

function Update() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let min = Math.floor(elapsedTime / (1000 * 60) % 60);
    let sec = Math.floor(elapsedTime / 1000 % 60);
    let millisec = Math.floor(elapsedTime % 1000 / 10);
  
    hours = String(hours).padStart(2,"0");
    min = String(min).padStart(2,"0");
    sec = String(sec).padStart(2,"0");
    millisec = String(millisec).padStart(2,"0");

    display.textContent = `${hours}:${min}:${sec}:${millisec}`;
}

function lap(){
    if(elapsedTime === 0) return;

    const li = document.createElement("li");
    li.textContent = display.textContent;
    laplist.appendChild(li);
}