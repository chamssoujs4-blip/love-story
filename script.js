const open=document.getElementById("open"),intro=document.getElementById("intro");
open.addEventListener("click",()=>{intro.classList.remove("hidden");document.getElementById("hint").textContent="وصلتك رسالة من القلب 💌";open.style.transform="translateY(-7px) scale(.97)"});
document.getElementById("begin").addEventListener("click",()=>document.getElementById("story").scrollIntoView({behavior:"smooth"}));
const answer=document.getElementById("answer");
document.getElementById("yes").addEventListener("click",()=>{answer.textContent="يا أجمل إجابة! 💗 لنكتب أجمل الفصول معاً، خطوة بخطوة. أحبك!";answer.classList.remove("hidden");burst()});
document.getElementById("think").addEventListener("click",()=>{answer.textContent="خذ كل وقتك… فالمشاعر الصادقة لا تستعجل، وأنا هنا بابتسامة ووردة لك. 🌷";answer.classList.remove("hidden")});
function burst(){for(let i=0;i<22;i++){const h=document.createElement("span");h.className="heart";h.textContent=i%2?"♡":"♥";h.style.left=(Math.random()*100)+"%";h.style.fontSize=(15+Math.random()*20)+"px";h.style.animationDuration=(3+Math.random()*3)+"s";document.getElementById("hearts").appendChild(h);setTimeout(()=>h.remove(),6500)}}
setInterval(()=>{const h=document.createElement("span");h.className="heart";h.textContent="♡";h.style.left=(Math.random()*100)+"%";h.style.fontSize=(12+Math.random()*14)+"px";h.style.animationDuration=(8+Math.random()*6)+"s";document.getElementById("hearts").appendChild(h);setTimeout(()=>h.remove(),15000)},1900);

// Official Amr Diab - Nour El Ein video. The visitor starts playback with a tap.
const musicButton=document.getElementById("music");
const youtubeFrame=document.getElementById("youtubeMusic");
let musicPlaying=false;
function sendYouTubeCommand(command){youtubeFrame.contentWindow.postMessage(JSON.stringify({event:"command",func:command,args:[]}),"*")}
musicButton.addEventListener("click",()=>{
  musicPlaying=!musicPlaying;
  sendYouTubeCommand(musicPlaying?"playVideo":"pauseVideo");
  musicButton.textContent=musicPlaying?"♫ أوقف نور العين":"♫ شغّل نور العين";
});
