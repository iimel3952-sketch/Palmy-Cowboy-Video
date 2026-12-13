const ROOT=window.PCV_ROOT||"";
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){localStorage.setItem(k,JSON.stringify(v))}};
function allVideos(){return [...(window.PCV_VIDEOS||[]),...store.get("pcv_added",[])].map(v=>({...v,src:v.src.startsWith("http")?v.src:ROOT+v.src,poster:v.poster?(v.poster.startsWith("http")?v.poster:ROOT+v.poster):""}))}
function ytId(u){const m=String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/);return m?m[1]:null}
let current=null;
function playVideo(v){current=v;const p=document.getElementById("heroPlayer"),yt=document.getElementById("ytWrap");const id=ytId(v.src);
 if(id&&yt){p.style.display="none";yt.innerHTML=`<iframe width="100%" style="aspect-ratio:16/9;border:0;border-radius:16px" src="https://www.youtube.com/embed/${id}?autoplay=1" allowfullscreen allow="autoplay;encrypted-media"></iframe>`}
 else if(p){p.style.display="";if(yt)yt.innerHTML="";p.src=v.src;p.poster=v.poster||"";p.play().catch(()=>{})}
 const t=document.getElementById("nowTitle"),d=document.getElementById("nowDesc");if(t)t.textContent=v.title;if(d)d.textContent=v.desc||"";
 renderLyrics(v);fetch("/api/views",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:v.id})}).catch(()=>{})}
function card(v){return `<div class="card"><img src="${v.poster||ROOT+"assets/img/boot-dusty.jpg"}" alt=""><div class="b"><span class="badge">${v.type==="short"?"SHORT":"VIDEO"}</span><h3>${v.title}</h3><p class="muted">${v.desc||""}</p><button onclick='playVideo(${JSON.stringify(v).replace(/'/g,"&#39;")})'>▶ Play</button> <a class="btn" href="${ROOT}page/watch.html?v=${encodeURIComponent(v.id)}">Watch page</a></div></div>`}
function renderGrid(q=""){const g=document.getElementById("grid");if(!g)return;g.innerHTML=allVideos().filter(v=>(v.title+v.category).toLowerCase().includes(q.toLowerCase())).map(card).join("")||"<p class=muted>No videos found.</p>"}
function addVideo(){const title=document.getElementById("addTitle").value.trim(),src=document.getElementById("addUrl").value.trim();if(!title||!src)return alert("Add a title and a link first.");
 const added=store.get("pcv_added",[]);added.push({id:"u"+Date.now(),title,type:src.includes("/shorts/")?"short":"video",src,poster:"",category:"Yours",desc:"Added by you"});store.set("pcv_added",added);renderGrid();alert("Added! Find it in All videos.")}
function setSpeed(s){const p=document.getElementById("heroPlayer");if(p)p.playbackRate=s}
function pip(){const p=document.getElementById("heroPlayer");if(p&&document.pictureInPictureEnabled)p.requestPictureInPicture().catch(()=>{})}
function toggleIn(key){if(!current)return alert("Play a video first.");let a=store.get(key,[]);a=a.includes(current.id)?a.filter(x=>x!==current.id):[...a,current.id];store.set(key,a);alert(a.includes(current.id)?"Saved ♥":"Removed")}
function toggleLike(){toggleIn("pcv_likes")}function toggleLater(){toggleIn("pcv_later")}
// Lyrics: timed lines [m:ss] text, saved per video
function parseLyrics(text){return text.split("\n").map(l=>{const m=l.match(/^\[(\d+):(\d{1,2})\]\s*(.*)$/);return m?{t:+m[1]*60+ +m[2],text:m[3]}:null}).filter(Boolean).sort((a,b)=>a.t-b.t)}
function lyricsFor(id){return store.get("pcv_lyrics_"+id,null)||"[0:00] [Add your first lyric line here]\n[0:05] [Next line — edit on the Lyrics page]"}
function renderLyrics(v){const box=document.getElementById("lyricsBox");if(!box)return;const lines=parseLyrics(lyricsFor(v.id));
 box.innerHTML=lines.map((l,i)=>`<div class="lyric" data-t="${l.t}" onclick="seekTo(${l.t})">${l.text}</div>`).join("");
 const p=document.getElementById("heroPlayer");if(p)p.ontimeupdate=()=>{let on=-1;lines.forEach((l,i)=>{if(p.currentTime>=l.t)on=i});box.querySelectorAll(".lyric").forEach((el,i)=>el.classList.toggle("on",i===on))}}
function seekTo(t){const p=document.getElementById("heroPlayer");if(p){p.currentTime=t;p.play().catch(()=>{})}}
function saveLyrics(){const id=document.getElementById("lyricVideo").value;store.set("pcv_lyrics_"+id,document.getElementById("lyricText").value);document.getElementById("lyricMsg").textContent="Saved ✓ Open Watch to see them sync."}
function copyLyrics(){navigator.clipboard&&navigator.clipboard.writeText(document.getElementById("lyricText").value);document.getElementById("lyricMsg").textContent="Copied ✓"}
// Shorts feed
function renderShorts(){const f=document.getElementById("shortsFeed");if(!f)return;const shorts=allVideos().filter(v=>v.type==="short");
 f.innerHTML=(shorts.length?shorts:allVideos()).map(v=>`<section class="short"><video src="${v.src}" poster="${v.poster}" loop playsinline onclick="this.paused?this.play():this.pause()"></video><strong>${v.title}</strong><span class="muted">Tap to play / pause · scroll for next</span></section>`).join("");
 const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector("video");if(e.isIntersecting)v.play().catch(()=>{});else v.pause()}),{threshold:.6});
 f.querySelectorAll(".short").forEach(s=>io.observe(s))}
// Init
document.addEventListener("DOMContentLoaded",()=>{renderGrid();renderShorts();
 const sel=document.getElementById("lyricVideo");
 if(sel){sel.innerHTML=allVideos().map(v=>`<option value="${v.id}">${v.title}</option>`).join("");
  const load=()=>document.getElementById("lyricText").value=lyricsFor(sel.value);sel.onchange=load;load()}
 const id=new URLSearchParams(location.search).get("v");const v=allVideos().find(x=>x.id===id);
 if(document.getElementById("nowTitle"))playVideo(v||allVideos()[0]);
 else{const p=document.getElementById("heroPlayer");if(p&&allVideos()[0]){p.src=allVideos()[0].src}}});
