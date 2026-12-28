const moodMessages = {
  happy: "希望你記得今天的好，也把這份小小的光留給明天。",
  sad: "難過沒有關係，不必急著好起來。今晚先讓自己被溫柔對待。",
  anxious: "先慢慢呼吸。你不需要現在就想清楚所有事情。",
  tired: "辛苦了。今天做到這裡就很好，休息不是一件需要道歉的事。",
  angry: "你的感受值得被聽見。先給自己一點空間，再慢慢整理心裡的聲音。"
};
let selectedMood = "calm";

document.querySelectorAll(".mood-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".mood-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    selectedMood = card.dataset.mood;
    document.getElementById("moodResultText").textContent = moodMessages[selectedMood];
  });
});
document.getElementById("goMusic").addEventListener("click", () => {
  document.querySelector("#music").scrollIntoView({behavior:"smooth"});
  const preferred = {happy:0,sad:1,anxious:0,tired:2,angry:2};
  if (selectedMood in preferred) selectTrack(preferred[selectedMood]);
});

const quotes = [
  "你不需要每一天都很勇敢，偶爾停下來，也是一種好好生活。",
  "即使今天沒有很閃耀，你也沒有因此失去光芒。",
  "慢慢來沒有關係，你正在用自己的速度前進。",
  "有些夜晚只是比較長，不代表天亮不會來。",
  "請記得，你也值得得到自己給別人的溫柔。",
  "不必急著成為誰，先好好成為自己就好。"
];
document.getElementById("newQuote").addEventListener("click", () => {
  const el = document.getElementById("quoteText");
  let next = el.dataset.last ? (Number(el.dataset.last)+1)%quotes.length : Math.floor(Math.random()*quotes.length);
  el.dataset.last = next;
  el.style.opacity = 0;
  setTimeout(() => { el.textContent = quotes[next]; el.style.opacity = 1; }, 220);
});

const tracks = [
  {title:"月光下的留白", artist:"平靜・環境音樂", file:"music/track-01.mp3"},
  {title:"寫給深夜的信", artist:"難過・柔和鋼琴", file:"music/track-02.mp3"},
  {title:"慢慢放空", artist:"疲憊・Lo-fi 氛圍", file:"music/track-03.mp3"}
];
const audio = document.getElementById("audioPlayer");
let trackIndex = 0;
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const playButton = document.getElementById("playPause");
const hint = document.getElementById("audioHint");
const list = document.getElementById("trackList");

function renderTracks(){
  list.innerHTML = "";
  tracks.forEach((track,i) => {
    const button = document.createElement("button");
    button.className = "track-chip" + (i===trackIndex ? " active" : "");
    button.textContent = `${String(i+1).padStart(2,"0")} · ${track.title}`;
    button.addEventListener("click",()=>selectTrack(i,true));
    list.appendChild(button);
  });
}
function selectTrack(index, autoplay=false){
  trackIndex = (index+tracks.length)%tracks.length;
  const track = tracks[trackIndex];
  audio.pause();
  audio.src = track.file;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  playButton.textContent = "▶";
  playButton.setAttribute("aria-label","播放");
  hint.textContent = `目前選擇：${track.file}。若尚未加入音檔，請將 MP3 放入 music 資料夾並使用這個檔名。`;
  renderTracks();
  if(autoplay) playAudio();
}
async function playAudio(){
  if(!audio.src) selectTrack(trackIndex);
  try { await audio.play(); playButton.textContent="Ⅱ"; playButton.setAttribute("aria-label","暫停"); hint.textContent="正在播放。祝你今晚有一段安靜的時間。"; }
  catch(e){ hint.textContent="找不到音檔或瀏覽器阻止播放。請確認 music 資料夾內有對應的 MP3 檔案。"; }
}
playButton.addEventListener("click",()=>audio.paused ? playAudio() : audio.pause());
audio.addEventListener("pause",()=>{playButton.textContent="▶";playButton.setAttribute("aria-label","播放");});
audio.addEventListener("play",()=>{playButton.textContent="Ⅱ";playButton.setAttribute("aria-label","暫停");});
document.getElementById("prevTrack").addEventListener("click",()=>selectTrack(trackIndex-1,true));
document.getElementById("nextTrack").addEventListener("click",()=>selectTrack(trackIndex+1,true));
document.getElementById("volume").addEventListener("input",e=>audio.volume=Number(e.target.value));
const seek = document.getElementById("seekBar");
audio.addEventListener("timeupdate",()=>{
  if(audio.duration){seek.value=(audio.currentTime/audio.duration)*100;document.getElementById("currentTime").textContent=formatTime(audio.currentTime);}
});
audio.addEventListener("loadedmetadata",()=>document.getElementById("duration").textContent=formatTime(audio.duration));
seek.addEventListener("input",()=>{if(audio.duration)audio.currentTime=(Number(seek.value)/100)*audio.duration;});
audio.addEventListener("ended",()=>selectTrack(trackIndex+1,true));
function formatTime(s){if(!Number.isFinite(s))return "0:00";return `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,"0")}`;}
audio.volume=.7; selectTrack(0); renderTracks();

// Diary is stored locally in this browser using localStorage.
const diaryForm = document.getElementById("diaryForm");
const entriesEl = document.getElementById("diaryEntries");
function getEntries(){try{return JSON.parse(localStorage.getItem("moodHouseEntries")||"[]");}catch{return [];}}
function renderEntries(){
  entriesEl.innerHTML="";
  getEntries().forEach(entry=>{
    const article=document.createElement("article");article.className="diary-entry";
    const time=document.createElement("time");time.textContent=entry.date;
    const mood=document.createElement("strong");mood.textContent=entry.mood;
    const p=document.createElement("p");p.textContent=entry.text;
    article.append(time,mood,p);entriesEl.appendChild(article);
  });
}
diaryForm.addEventListener("submit",e=>{
  e.preventDefault();
  const text=document.getElementById("diaryText").value.trim();
  if(!text){document.getElementById("formStatus").textContent="先寫下一點點心情吧。";return;}
  const entries=getEntries();
  entries.unshift({date:new Date().toLocaleString("zh-TW"),mood:document.getElementById("diaryMood").value,text});
  localStorage.setItem("moodHouseEntries",JSON.stringify(entries.slice(0,30)));
  document.getElementById("diaryText").value="";
  document.getElementById("formStatus").textContent="已替你收藏這段心情。";
  renderEntries();
});
renderEntries();

// Mobile navigation
const menuToggle=document.getElementById("menuToggle"), nav=document.getElementById("mainNav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));

// Highlight the current navigation section while scrolling.
const sections=[...document.querySelectorAll("main section[id]")];
const observer=new IntersectionObserver(items=>{
  items.forEach(item=>{if(item.isIntersecting){document.querySelectorAll(".nav-link").forEach(link=>link.classList.toggle("active",link.getAttribute("href")==="#"+item.target.id));}});
},{rootMargin:"-35% 0px -55% 0px"});
sections.forEach(section=>observer.observe(section));
