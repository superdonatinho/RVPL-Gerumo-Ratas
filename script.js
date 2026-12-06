const tasks = [
  { icon:"💚", title:"Padovanok nuoširdų komplimentą", text:"Pasakyk kolegai, ką jame vertini. Kartais vienas sakinys gali praskaidrinti visą dieną." },
  { icon:"🎁", title:"Padėkok už pagalbą", text:"Prisimink žmogų, kuris šiemet tau padėjo, ir padėkok jam – gyvai arba žinute." },
  { icon:"⭐", title:"Pastebėk savo komandą", text:"Pasidalink su kolegomis vienu dalyku, kuriuo didžiuojiesi savo skyriuje." },
  { icon:"☕", title:"Pakviesk trumpai pertraukai", text:"Pakviesk kolegą kartu išgerti kavos ar arbatos ir skirkite kelias minutes pokalbiui." },
  { icon:"💌", title:"Palik šiltą palinkėjimą", text:"Sukurk trumpą anoniminį kalėdinį palinkėjimą RVPL kolegoms." },
  { icon:"✨", title:"Pasidalink geru prisiminimu", text:"Prisimink vieną gražią šių metų akimirką darbe ir papasakok ją kolegai." },
  { icon:"🤝", title:"Užmegzk naują pokalbį", text:"Pasisveikink ir trumpai pasikalbėk su kolega, su kuriuo kasdien retai susitinki." },
  { icon:"🌟", title:"Įvardyk tris stiprybes", text:"Pasakyk tris dalykus, kurie daro tavo kolektyvą ypatingą." },
  { icon:"🎄", title:"Padovanok šventinį linkėjimą", text:"Palinkėk gražių švenčių kolegai iš kito skyriaus ar padalinio." },
  { icon:"🫶", title:"Pasakyk, kas suteikia prasmės", text:"Pasidalink su kolega, kokia maža darbo akimirka tau primena, kodėl tavo darbas svarbus." },
  { icon:"📸", title:"Įamžink šventinę akimirką", text:"Jei norisi, nusifotografuok prie pagrindinės ligoninės eglutės ir pasidalyk šypsena." },
  { icon:"🕯️", title:"Palinkėk visai bendruomenei", text:"Sugalvok vieną šiltą palinkėjimą visiems RVPL darbuotojams ateinantiems metams." }
];

const colors = ["#3b7751","#82c48f","#3b7751","#efe5a5","#3b7751","#82c48f",
                "#bd953c","#3b7751","#82c48f","#3b7751","#e2c87c","#3b7751"];
const wheel = document.getElementById("wheel");
const ctx = wheel.getContext("2d");
const spinBtn = document.getElementById("spinBtn");
const result = document.getElementById("result");
const soundBtn = document.getElementById("soundBtn");
let rotation = 0, spinning = false, soundOn = false, audioCtx = null, lastIndex = -1;

function drawWheel() {
  const size = wheel.width, c = size/2, r = size/2 - 18, step = Math.PI*2/tasks.length;
  ctx.clearRect(0,0,size,size);
  ctx.save(); ctx.translate(c,c); ctx.rotate(rotation);
  tasks.forEach((task,i) => {
    const start = -Math.PI/2 + i*step, end = start+step;
    ctx.beginPath(); ctx.moveTo(0,0); ctx.arc(0,0,r,start,end); ctx.closePath();
    ctx.fillStyle = colors[i]; ctx.fill();
    ctx.lineWidth = 5; ctx.strokeStyle = "#fff8f3"; ctx.stroke();
    ctx.save(); ctx.rotate(start+step/2); ctx.translate(r*.70,0);
    ctx.rotate(Math.PI/2);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "64px system-ui, Apple Color Emoji, Segoe UI Emoji";
    ctx.fillText(task.icon,0,0);
    ctx.restore();
  });
  ctx.beginPath(); ctx.arc(0,0,r,0,Math.PI*2); ctx.lineWidth=15; ctx.strokeStyle="#fff8f3"; ctx.stroke();
  ctx.restore();
}
drawWheel();

function playTick() {
  if (!soundOn) return;
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type="sine"; osc.frequency.value=620;
    gain.gain.setValueAtTime(.0001,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.08,audioCtx.currentTime+.01);
    gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.09);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime+.1);
  } catch(e) {}
}
function selectedIndex() {
  const step = Math.PI*2/tasks.length;
  const pointerAngle = Math.PI; // rodyklė kairėje
  let relative = (pointerAngle - (-Math.PI/2 + rotation)) % (Math.PI*2);
  if (relative < 0) relative += Math.PI*2;
  return Math.floor(relative/step) % tasks.length;
}
function spin() {
  if (spinning) return;
  spinning = true; spinBtn.disabled = true; result.hidden = true;
  document.getElementById("thanks").hidden = true;
  document.getElementById("hint").textContent = "Ratas sukasi…";
  const start = rotation;
  const extra = (Math.PI*2) * (5 + Math.random()*2);
  const targetOffset = Math.random()*Math.PI*2;
  const total = extra + targetOffset;
  const duration = 4300;
  const startTime = performance.now();
  let lastTickSegment = -1;
  function animate(now) {
    const t = Math.min(1,(now-startTime)/duration);
    const eased = 1-Math.pow(1-t,4);
    rotation = start + total*eased;
    drawWheel();
    const idx = selectedIndex();
    if (idx !== lastTickSegment && t < .97) { playTick(); lastTickSegment=idx; }
    if (t < 1) requestAnimationFrame(animate);
    else {
      spinning=false; spinBtn.disabled=false;
      const chosen = selectedIndex();
      lastIndex=chosen;
      showTask(chosen);
    }
  }
  requestAnimationFrame(animate);
}
function showTask(index) {
  const task=tasks[index];
  document.getElementById("resultIcon").textContent=task.icon;
  document.getElementById("resultTitle").textContent=task.title;
  document.getElementById("resultText").textContent=task.text;
  result.hidden=false;
  document.getElementById("hint").textContent="Tavo misija paruošta. Mažas geras darbas – didelis dalykas.";
  result.scrollIntoView({behavior:"smooth",block:"nearest"});
}
spinBtn.addEventListener("click",spin);
document.getElementById("againBtn").addEventListener("click",spin);
document.getElementById("doneBtn").addEventListener("click",()=>{
  document.getElementById("thanks").hidden=false;
  document.getElementById("doneBtn").textContent="Atlikta ✓";
  document.getElementById("doneBtn").disabled=true;
});
document.getElementById("againBtn").addEventListener("click",()=>{
  document.getElementById("doneBtn").disabled=false;
  document.getElementById("doneBtn").textContent="Atlikta! 💚";
});
soundBtn.addEventListener("click",()=>{
  soundOn=!soundOn;
  soundBtn.textContent=soundOn?"♫":"♪";
  soundBtn.classList.toggle("active",soundOn);
  if(soundOn) { try { audioCtx ||= new (window.AudioContext || window.webkitAudioContext)(); audioCtx.resume(); } catch(e){} }
});
const helpDialog=document.getElementById("helpDialog");
document.getElementById("helpBtn").addEventListener("click",()=>helpDialog.showModal());
document.getElementById("closeHelp").addEventListener("click",()=>helpDialog.close());
document.querySelector(".home").addEventListener("click",e=>{e.preventDefault(); result.hidden=true; rotation=0; drawWheel(); document.getElementById("hint").textContent="Paspausk širdelę rato centre ir ištrauk savo gerumo misiją.";});
