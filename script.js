function showPage(pageId){
document.querySelectorAll(".page").forEach(page=>page.classList.remove("active"));
document.getElementById(pageId).classList.add("active");
if(pageId==="page3"){startCelebration();}
}

const noBtn=document.getElementById("noBtn");
if(noBtn){
noBtn.addEventListener("click",()=>{
noBtn.style.display="none";
const msg=document.getElementById("lieMessage");
msg.innerHTML="Ehehe~ Jhooth bolna buri baat hai 😝❤️";
msg.classList.add("show");
});
}

const shinchan=document.getElementById("shinchan");
if(shinchan){
shinchan.addEventListener("click",()=>{
shinchan.classList.add("shake");
setTimeout(()=>shinchan.classList.remove("shake"),700);
createHearts(20);
const ayy=document.getElementById("ayyoooo");
ayy.innerHTML="Ayyoooo 😭😂";
ayy.classList.add("show");
const funnyAudio=document.getElementById("funnyAudio");
if(funnyAudio){funnyAudio.currentTime=0;funnyAudio.play();}
});
}

function startCelebration(){
launchConfetti();
createHearts(50);
const birthdayMusic=document.getElementById("birthdayMusic");
if(birthdayMusic){birthdayMusic.play();}
setInterval(()=>createHearts(8),1500);
}

function createHearts(count){
for(let i=0;i<count;i++){
const heart=document.createElement("div");
heart.classList.add("heart");
heart.innerHTML="❤️";
heart.style.left=Math.random()*window.innerWidth+"px";
heart.style.top=window.innerHeight+"px";
heart.style.fontSize=Math.random()*20+20+"px";
document.body.appendChild(heart);
setTimeout(()=>heart.remove(),5000);
}
}

function launchConfetti(){
for(let i=0;i<150;i++){
const confetti=document.createElement("div");
confetti.classList.add("confetti");
confetti.style.left=Math.random()*window.innerWidth+"px";
confetti.style.top="-20px";
confetti.style.background=randomColor();
confetti.style.animationDelay=Math.random()*2+"s";
document.body.appendChild(confetti);
setTimeout(()=>confetti.remove(),7000);
}
}

function randomColor(){
const colors=["#ff69b4","#ff1493","#ffb6c1","#ff85c1","#ffc0cb","#ffd700","#ffffff"];
return colors[Math.floor(Math.random()*colors.length)];
}

const buriBtn=document.getElementById("buriBtn");
if(buriBtn){
buriBtn.addEventListener("click",()=>{
const buriAudio=document.getElementById("buriAudio");
if(buriAudio){buriAudio.currentTime=0;buriAudio.play();}
createHearts(25);
launchConfetti();
});
}

window.addEventListener("load",()=>{
const card=document.getElementById("birthdayCard");
if(card){
setTimeout(()=>card.classList.add("open"),1000);
}
});