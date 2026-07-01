const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

const progress = document.querySelector(".progress");

const radius = 130;
const circumference = 2 * Math.PI * radius;

progress.style.strokeDasharray = circumference;
progress.style.strokeDashoffset = circumference;

let running = false;
let startTime = 0;
let elapsed = 0;
let timer;
let lapCount = 1;

function format(ms){

    let minutes = Math.floor(ms/60000);
    let seconds = Math.floor((ms%60000)/1000);
    let centi = Math.floor((ms%1000)/10);

    return `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}.${String(centi).padStart(2,'0')}`;
}

function update(){

    elapsed = Date.now()-startTime;

    display.textContent = format(elapsed);

    let percent = (elapsed%60000)/60000;

    progress.style.strokeDashoffset =
        circumference - percent*circumference;
}

startBtn.onclick=function(){

    if(!running){

        running=true;

        startTime=Date.now()-elapsed;

        timer=setInterval(update,10);

        startBtn.innerHTML="❚❚";

    }else{

        running=false;

        clearInterval(timer);

        startBtn.innerHTML="▶";

    }

}

resetBtn.onclick=function(){

    running=false;

    clearInterval(timer);

    elapsed=0;

    display.textContent="00:00.00";

    progress.style.strokeDashoffset=circumference;

    laps.innerHTML="";

    lapCount=1;

    startBtn.innerHTML="▶";

}

lapBtn.onclick=function(){

    if(!running) return;

    const div=document.createElement("div");

    div.className="lap";

    div.innerHTML=`
        <span>${lapCount}</span>
        <span>${format(elapsed)}</span>
    `;

    laps.prepend(div);

    lapCount++;

}