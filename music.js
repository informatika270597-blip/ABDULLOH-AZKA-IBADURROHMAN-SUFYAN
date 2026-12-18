// MUSIK LATAR ZONA AKTIF
// Musik dibuat langsung oleh browser (Web Audio API), jadi orisinal dan bebas hak cipta.
//
// Ingin memakai lagu sendiri? Isi MUSIC_SRC dengan path file audio, misalnya "musik/latar.mp3".
// Pastikan kamu punya hak/lisensi untuk lagu tersebut (misalnya musik bebas royalti).
// Jika dibiarkan kosong, musik sintetis bawaan yang dipakai.

(function(){
const MUSIC_SRC="";

const KEY_STATE="zonaAktifMusic";
const KEY_VOL="zonaAktifMusicVol";

const store={
get(k){try{return localStorage.getItem(k);}catch{return null;}},
set(k,v){try{localStorage.setItem(k,v);}catch{}}
};

let volume=parseFloat(store.get(KEY_VOL));
if(!(volume>=0&&volume<=1))volume=.5;

let ctx=null,master=null,noiseBuf=null;
let timer=null,step=0,nextTime=0;
let audioEl=null;
let playing=false,pausedByTab=false;

// ---------- TAMPILAN TOMBOL ----------
const wrap=document.createElement("div");
wrap.className="music-player";
wrap.innerHTML=
`<button type="button" class="music-btn" aria-pressed="false" aria-label="Putar musik latar" title="Musik latar"><span class="eq"><i></i><i></i><i></i><i></i></span></button>`+
`<input type="range" class="music-vol" min="0" max="100" value="${Math.round(volume*100)}" aria-label="Volume musik">`;
document.body.appendChild(wrap);

const btn=wrap.querySelector(".music-btn");
const slider=wrap.querySelector(".music-vol");

function paint(on){
wrap.classList.toggle("playing",on);
btn.setAttribute("aria-pressed",String(on));
btn.setAttribute("aria-label",on?"Matikan musik latar":"Putar musik latar");
}

// ---------- SINTESIS MUSIK ----------
const BPM=104;
const STEP=60/BPM/4;
const mtof=m=>440*Math.pow(2,(m-69)/12);

// progresi akord: Am - F - C - G
const CHORDS=[
{root:45,notes:[57,60,64]},
{root:41,notes:[53,57,60]},
{root:48,notes:[60,64,67]},
{root:43,notes:[55,59,62]}
];
// pola arpeggio (3 = nada pertama satu oktaf lebih tinggi)
const ARP=[0,1,2,1,2,1,0,1,2,1,0,1,2,3,2,1];

function tone(type,freq,t,dur,vol){
const o=ctx.createOscillator();
const g=ctx.createGain();
o.type=type;
o.frequency.setValueAtTime(freq,t);
g.gain.setValueAtTime(0.0001,t);
g.gain.exponentialRampToValueAtTime(vol,t+0.015);
g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
o.connect(g);
g.connect(master);
o.start(t);
o.stop(t+dur+0.05);
}

function kick(t){
const o=ctx.createOscillator();
const g=ctx.createGain();
o.frequency.setValueAtTime(140,t);
o.frequency.exponentialRampToValueAtTime(45,t+0.12);
g.gain.setValueAtTime(0.55,t);
g.gain.exponentialRampToValueAtTime(0.0001,t+0.2);
o.connect(g);
g.connect(master);
o.start(t);
o.stop(t+0.25);
}

function hat(t){
const src=ctx.createBufferSource();
const hp=ctx.createBiquadFilter();
const g=ctx.createGain();
src.buffer=noiseBuf;
hp.type="highpass";
hp.frequency.value=7000;
g.gain.setValueAtTime(0.08,t);
g.gain.exponentialRampToValueAtTime(0.0001,t+0.05);
src.connect(hp);
hp.connect(g);
g.connect(master);
src.start(t);
src.stop(t+0.07);
}

function playStep(i,t){
const ch=CHORDS[Math.floor(i/16)%CHORDS.length];
const s=i%16;

if(s===0||s===8)kick(t);
if(s%4===2)hat(t);

if(s===0||s===6||s===8||s===14){
tone("triangle",mtof(ch.root),t,STEP*3,0.32);
}

const idx=ARP[s];
const midi=(idx===3?ch.notes[0]:ch.notes[idx])+12;
tone("triangle",mtof(midi),t,STEP*1.8,0.11);

if(s===0){
ch.notes.forEach(n=>tone("sine",mtof(n),t,STEP*15,0.045));
}
}

function scheduler(){
while(nextTime<ctx.currentTime+0.3){
playStep(step,nextTime);
nextTime+=STEP;
step++;
}
}

function buildAudio(){
const AC=window.AudioContext||window.webkitAudioContext;
if(!AC)return false;
ctx=new AC();
master=ctx.createGain();
const lp=ctx.createBiquadFilter();
lp.type="lowpass";
lp.frequency.value=3500;
master.connect(lp);
lp.connect(ctx.destination);

noiseBuf=ctx.createBuffer(1,ctx.sampleRate*0.1,ctx.sampleRate);
const data=noiseBuf.getChannelData(0);
for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
return true;
}

// ---------- KONTROL ----------
async function start(){
try{
if(MUSIC_SRC){
if(!audioEl){audioEl=new Audio(MUSIC_SRC);audioEl.loop=true;}
audioEl.volume=volume;
await audioEl.play();
}else{
if(!ctx&&!buildAudio())return false;
master.gain.value=volume*0.35;
await ctx.resume();
if(!timer){
nextTime=ctx.currentTime+0.1;
timer=setInterval(scheduler,60);
}
}
}catch{
return false;
}
playing=true;
paint(true);
store.set(KEY_STATE,"on");
return true;
}

function halt(){
if(audioEl)audioEl.pause();
if(timer){clearInterval(timer);timer=null;}
if(ctx)ctx.suspend();
}

function stop(){
halt();
playing=false;
paint(false);
store.set(KEY_STATE,"off");
}

btn.addEventListener("click",()=>{
if(playing)stop();else start();
});

slider.addEventListener("input",()=>{
volume=slider.value/100;
store.set(KEY_VOL,String(volume));
if(master)master.gain.value=volume*0.35;
if(audioEl)audioEl.volume=volume;
});

// jeda saat tab disembunyikan
document.addEventListener("visibilitychange",()=>{
if(document.hidden&&playing){
halt();
pausedByTab=true;
}else if(!document.hidden&&pausedByTab){
pausedByTab=false;
start();
}
});

// Browser memblokir suara otomatis. Musik dimulai pada interaksi pertama
// (klik / sentuh / tombol keyboard), kecuali pengunjung pernah mematikannya.
if(store.get(KEY_STATE)!=="off"){
const unlock=e=>{
if(e.target&&e.target.closest&&e.target.closest(".music-player"))return;
start().then(ok=>{
if(ok){
["click","touchend","keydown"].forEach(ev=>document.removeEventListener(ev,unlock));
}
});
};
["click","touchend","keydown"].forEach(ev=>document.addEventListener(ev,unlock));
}
})();
