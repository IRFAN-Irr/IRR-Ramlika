window.addEventListener("load", () => {

const music = document.getElementById("introMusic");

music.load();

});
const enterBtn = document.getElementById("enterBtn");

enterBtn.addEventListener("click", () => {
const music =
document.getElementById("introMusic");
music.currentTime = 0;
music.play();
music.volume = 1;

music.play().catch(err=>{
console.log(err);
});
    

    document.getElementById("loader").style.display = "none";
    document.getElementById("mainContent").style.display = "block";

    const name = "RAVALIKA";
    let i = 1;

    const title = document.getElementById("ravalikaText");
    title.innerText = "R";

    const interval = setInterval(() => {

        title.innerText = name.slice(0, i);

        i++;

        if (i > name.length) {

            clearInterval(interval);

            setTimeout(() => {

                document.getElementById("titleReveal").style.display = "none";
                document.getElementById("welcomeSection").style.display = "block";

                showWelcome();

            }, 1500);

        }

    }, 250);

});

function showWelcome() {

setTimeout(() => {
document.getElementById("word1").style.display = "block";
}, 1000);

setTimeout(() => {
document.getElementById("word2").style.display = "block";
}, 4000);

setTimeout(() => {
document.getElementById("word3").style.display = "block";
}, 8000);

setTimeout(() => {
document.getElementById("inviteCard").style.display = "block";
}, 10000);

}

document.addEventListener("click", (e) => {

    if (e.target.id === "continueBtn") {
        document.getElementById("introMusic").pause();
        document.getElementById("chapter1Music").play();

    document.querySelector(".hero").style.display = "none";

    document.getElementById("cuteUniverse").style.display = "block";

    setupScratch();

}

});

let currentFace = 1;
const unlockedFaces = [1];
let faceUnlocked = false;

const img = document.getElementById("faceImage");
const canvas = document.getElementById("scratchCanvas");
const ctx = canvas.getContext(
"2d",
{ willReadFrequently:true }
);

function setupScratch() {

    faceUnlocked = false;

    canvas.style.display = "block";

    setTimeout(() => {

        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "#666";

        ctx.fillRect(
            0,
            0,
            canvas.width,
            canvas.height
        );

    }, 100);

}

let scratching = false;

canvas.addEventListener("pointerdown", () => {
    scratching = true;
});

window.addEventListener("pointerup", () => {
    scratching = false;
});

canvas.addEventListener("pointermove", (e) => {

    if (!scratching || faceUnlocked) return;

    const rect = canvas.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.globalCompositeOperation = "destination-out";

    ctx.beginPath();

    ctx.arc(
        x,
        y,
        60,
        0,
        Math.PI * 2
    );

    ctx.fill();

    checkScratchProgress();

});

function checkScratchProgress() {

    if (canvas.width === 0 || canvas.height === 0) {
        return;
    }

    try {

        const imageData = ctx.getImageData(
            0,
            0,
            canvas.width,
            canvas.height
        );

        let transparent = 0;

        for (let i = 3; i < imageData.data.length; i += 4) {

            if (imageData.data[i] === 0) {
                transparent++;
            }

        }

        const percent =
            transparent /
            (canvas.width * canvas.height);

        if (percent > 0.15) {
            revealFace();
        }

    } catch (err) {

        console.log(err);

    }

}

function revealFace() {

    if (faceUnlocked) return;

    faceUnlocked = true;
    if(!unlockedFaces.includes(currentFace)){
unlockedFaces.push(currentFace);
}

    canvas.style.display = "none";

    img.classList.remove("revealed");
    void img.offsetWidth;
    img.classList.add("revealed");

    if (navigator.vibrate) {
        navigator.vibrate(200);
    }

}

document.getElementById("nextFaceBtn")
.addEventListener("click", () => {

    if (!faceUnlocked) {

        alert("Scratch to unlock first");
        return;

    }

   if(currentFace >= 25){

    startMemoriesIntro();

    return;

}

    currentFace++;
    if(unlockedFaces.includes(currentFace)){

faceUnlocked = true;
canvas.style.display = "none";

}else{

faceUnlocked = false;
setupScratch();

}

    img.src = `photos/cute/Cute ${currentFace}.png`;

    document.getElementById("currentFace").innerText = currentFace;

    
});
document.getElementById("prevFaceBtn")
.addEventListener("click",()=>{

if(currentFace <= 1){
return;
}

currentFace--;

img.src =
`photos/cute/Cute ${currentFace}.png`;

document.getElementById("currentFace")
.innerText = currentFace;

if(unlockedFaces.includes(currentFace)){

faceUnlocked = true;
canvas.style.display = "none";

}else{

faceUnlocked = false;
setupScratch();

}

});

function startMemoriesIntro(){
    document.getElementById("chapter1Music").pause();

document.querySelector(".hero").style.display = "none";

document.getElementById("cuteUniverse").style.display = "none";

document.getElementById("memoriesIntro").style.display = "flex";

window.scrollTo({
top:0
});

setTimeout(()=>{



},8000);

}

let score = 0;

document.getElementById("enterMemoriesBtn")
.addEventListener("click",()=>{

document.getElementById("memoriesIntro")
.style.display = "none";

document.getElementById("fruitGameSection")
.style.display = "flex";

window.scrollTo({
top:0
});

});


const gameCanvas =
document.getElementById("gameCanvas");

const gctx =
gameCanvas.getContext("2d");

gameCanvas.width = 350;
gameCanvas.height = 550;

let objects = [];

function spawnObject(){

const bombChance =
Math.random() < 0.75;

const fruits =
["🍎","🍓","🍉","🍍","🍇"];

objects.push({

x: Math.random()*280,
y: -50,

speed:
1.5 + Math.random()*1.5,

type:
bombChance ? "bomb" : "fruit",

emoji:
fruits[Math.floor(Math.random()*fruits.length)]

});

}

setInterval(spawnObject,700);

function gameLoop(){

gctx.clearRect(
0,
0,
gameCanvas.width,
gameCanvas.height
);

objects.forEach(obj=>{

obj.y += obj.speed;

gctx.font = "40px serif";

if(obj.type==="fruit"){

const fruits =
["🍎","🍓","🍉","🍍","🍇"];

gctx.fillText(
obj.emoji,
obj.x,
obj.y
);

}else{

gctx.fillText(
"💣",
obj.x,
obj.y
);

}

});

objects =
objects.filter(
obj => obj.y < 650
);

requestAnimationFrame(
gameLoop
);

}
gameCanvas.addEventListener("click",(e)=>{

const rect =
gameCanvas.getBoundingClientRect();

const x =
e.clientX - rect.left;

const y =
e.clientY - rect.top;

objects.forEach((obj,index)=>{

const dx = x - obj.x;
const dy = y - obj.y;

const distance =
Math.sqrt(dx*dx + dy*dy);

if(distance < 35){

if(obj.type === "fruit"){

score += 5;

document.getElementById("score")
.innerText = score;

if(score >= 100){

document.getElementById("fruitGameSection")
.style.display = "none";

document.getElementById("memoryRevealPopup")
.style.display = "flex";

}

}else{


score -= 10;

if(score < 0){
score = 0;
}

document.getElementById("score")
.innerText = score;

if(navigator.vibrate){
navigator.vibrate([150,100,150]);
}

document.body.style.transform =
"translateX(8px)";

setTimeout(()=>{
document.body.style.transform =
"translateX(0px)";
},100);

}

objects.splice(index,1);

}

});

});
gameLoop();
document.getElementById("revealMemoryBtn")
.addEventListener("click",()=>{

document.getElementById("memoryRevealPopup")
.style.display = "none";

document.getElementById("memoriesSection")
.style.display = "block";

document.querySelector(".memoryIntroCard")
.style.display = "flex";

document.querySelector(".memoryCard")
.style.display = "flex";
setTimeout(()=>{

document.getElementById("firstMemory")
.classList.add("revealed");

},300);

document.getElementById("showMoreMemoriesBtn")
.style.display = "block";

window.scrollTo({
top:0,
behavior:"smooth"
});

});
document.getElementById("showMoreMemoriesBtn")
.addEventListener("click",()=>{

document.getElementById("memoryLaneTitle")
.style.display = "block";

document.getElementById("memoryGallery")
.style.display = "block";

document.getElementById("showMoreMemoriesBtn")
.style.display = "none";

});
const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.25
});

document.querySelectorAll(".memoryPhoto")
.forEach(photo=>{

observer.observe(photo);

});
document.querySelectorAll(".emotionalPhoto")
.forEach(photo=>{
observer.observe(photo);
});

document.getElementById("chapter3Btn")
.addEventListener("click",()=>{

document.getElementById("memoriesSection")
.style.display = "none";

document.getElementById("chapter3Intro")
.style.display = "flex";
console.log("CHAPTER 3 CLICKED");

window.scrollTo({
top:0,
behavior:"smooth"
});

});

document.getElementById("enterChapter3Btn")
.addEventListener("click",()=>{

document.getElementById("chapter3Intro")
.style.display = "none";

document.getElementById("emotionalSection")
.style.display = "block";

window.scrollTo({
top:0,
behavior:"smooth"
});

});
document.getElementById("chapter4Btn")
.addEventListener("click",()=>{

document.getElementById("emotionalSection")
.style.display = "none";

document.getElementById("chapter4Intro")
.style.display = "flex";

window.scrollTo({
top:0,
behavior:"smooth"
});

});

document.getElementById("enterChapter4Btn")
.addEventListener("click",()=>{

document.getElementById("chapter4Intro")
.style.display = "none";

document.getElementById("queenSection")
.style.display = "block";

window.scrollTo({
top:0,
behavior:"smooth"
});

});
document.querySelectorAll(".queenPhoto")
.forEach(photo=>{
observer.observe(photo);
});

document.getElementById("chapter4Btn")
.addEventListener("click",()=>{

document.getElementById("emotionalSection")
.style.display="none";

document.getElementById("chapter4Intro")
.style.display="flex";

window.scrollTo({
top:0,
behavior:"smooth"
});

});

document.getElementById("enterChapter4Btn")
.addEventListener("click",()=>{

console.log("CHAPTER 4 CLICKED");

document.getElementById("chapter4Intro")
.style.display="none";

document.getElementById("queenSection")
.style.display="block";

window.scrollTo({
top:0,
behavior:"smooth"
});

});
document.getElementById("finalChapterBtn")
.addEventListener("click",()=>{

document.getElementById("queenSection")
.style.display = "none";

document.getElementById("finalChapterIntro")
.style.display = "flex";

window.scrollTo({
top:0,
behavior:"smooth"
});

});

document.getElementById("giftBtn")
.addEventListener("click",()=>{

document.getElementById("giftPopup")
.style.display = "flex";

});

document.getElementById("openGiftBtn")
.addEventListener("click",()=>{

document.getElementById("giftPopup")
.style.display = "none";

document.getElementById("letterPopup")
.style.display = "flex";

});

document.getElementById("closeLetterBtn")
.addEventListener("click",()=>{

document.getElementById("letterPopup")
.style.display = "none";

window.scrollTo({
top:0,
behavior:"smooth"
});

});
const birthdayDate =
new Date("June 17, 2026 00:00:00").getTime();

setInterval(()=>{

const now = new Date().getTime();

const distance =
birthdayDate - now;

const days =
Math.floor(distance/(1000*60*60*24));

const hours =
Math.floor(
(distance%(1000*60*60*24))
/
(1000*60*60)
);

const minutes =
Math.floor(
(distance%(1000*60*60))
/
(1000*60)
);

const seconds =
Math.floor(
(distance%(1000*60))
/
1000
);

if(document.getElementById("days")){

document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;
document.getElementById("seconds").innerText = seconds;

}

},1000);
const musicBtn =
document.getElementById("musicToggle");

const music =
document.getElementById("introMusic");

musicBtn.addEventListener("click",()=>{

if(music.paused){

music.play();

musicBtn.innerHTML =
"🔊 MUSIC ON";

}else{

music.pause();

musicBtn.innerHTML =
"🔇 MUSIC OFF";

}

});
