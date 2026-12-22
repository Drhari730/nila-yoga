const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const keys=Object.keys(timeline), ids=keys.slice(0,5), singles=keys.slice(5)
const names=['Everyday yoga','Type 2 diabetes','High blood pressure','Joint stiffness & arthritis','Persistent low back pain','Ankle bends','Natural breathing','Triangle pose']
const focus=['A gentle start','Chair movement','Quiet mobility','Hands, feet & elbows','A supported pause','Goolf Naman','Breath awareness','Trikonasana']
const moods=['Morning strings','Tea garden','Waterfall dusk','Lotus bells','Moonlit tide','Amber notes','Still water','Evening chimes']
const desc=['Move from the mat to an optional standing pose, then settle into rest.','A seated break with gentle movements for the hands, feet and elbows.','Move at an easy pace and let your breathing stay natural.','Explore a small, comfortable range of motion from a sturdy chair.','Take a few quiet minutes with your back supported.','Explore three gentle rounds of movement through both ankles.','Notice the air entering and leaving your nose at its own pace.','Follow a slow side bend and return to centre on both sides.']
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
const lengthText=k=>timeline[k][0]%60===0?timeline[k][0]/60+' min':clock(timeline[k][0])
let stored={marks:[],times:{},remember:false}
try{stored={...stored,...JSON.parse(localStorage.getItem('nila2')||'{}')}}catch{}
function persist(){try{localStorage.setItem('nila2',JSON.stringify(stored))}catch{}$('#count').textContent=stored.marks.length||''}
const book=k=>'<button class="bookmark" aria-label="Save '+names[keys.indexOf(k)]+'" title="Save to this device" aria-pressed="'+stored.marks.includes(k)+'" data-save="'+k+'"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" fill="'+(stored.marks.includes(k)?'currentColor':'none')+'" stroke-width="1.8"><path d="M5 21V4Q5 3 6 3H18Q19 3 19 4V21L12 16Z"/></svg></button>'
const cite=(...list)=>'<div class="refs">'+list.map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+refs[k][1]+'">'+refs[k][0]+' ↗</a>').join('')+'</div>'
const head=(k,t,d)=>'<section class="intro"><div class="eyebrow">'+k+'</div><h1>'+t+'</h1><p>'+d+'</p></section>'
const row=(k,t,link='')=>'<div class="row"><div><div class="eyebrow">'+k+'</div><h2>'+t+'</h2></div>'+link+'</div>'
function cards(list){return '<div class="grid">'+(list.length?list.map(k=>{
 const i=keys.indexOf(k),[D]=timeline[k]
 return '<article class="tile"><a href="#'+k+'"><div class="art"><div class="picture cover'+i+'"></div><div class="time">▶ &nbsp; '+lengthText(k)+'</div><div class="progress" style="width:'+Math.min(100,100*(stored.times[k]||0)/D)+'%"></div></div><small>'+focus[i]+'</small><h3>'+names[i]+'</h3><p>'+desc[i]+'</p></a>'+book(k)+'</article>'
}).join(''):'<div class="empty">No videos here yet. <a href="#library">Explore the library</a></div>')+'</div>'}
const menu=i=>'<select aria-label="Choose background sound" id="mood">'+moods.map((m,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+m+'</option>').join('')+'</select>'
const soundPanel=()=>'<section class="sound"><div class="eyebrow">Sound studio</div><h2>Find your background sound</h2><p>Listen to eight original arrangements of soft tones, bells and ambient textures. Or practise with the voice alone.</p><div class="controls">'+menu(4)+'<button class="btn" id="listen">▶ &nbsp; Listen</button></div><div class="wave" style="margin:18px 0 0">'+Array.from({length:36},(_,j)=>'<i style="--h:'+(7+24*Math.abs(Math.sin(j*.71)))+'px;animation-delay:-'+(j%7)/7+'s"></i>').join('')+'</div></section>'
const hero=()=>'<section class="hero"><div><div class="eyebrow">Daily practice &nbsp; • &nbsp; 8 minutes</div><h1>A little yoga,<br><em>every day.</em></h1><p>Follow an illustrated guide through gentle movement, natural breathing and a quiet finish.</p><div class="flex"><a class="btn" href="#daily"><span class="play">▶</span> Start daily yoga</a><a href="#library">Browse all videos ↗</a></div></div>'+heroArt()+Array.from({length:12},(_,n)=>'<i class="spark" style="left:'+((n*47)%97)+'%;top:'+((n*31)%97)+'%;animation-delay:-'+(n*.47)+'s"></i>').join('')+'</section>'
const lanes=()=>'<section class="lanes" aria-label="Explore Nila">'+[
['nidra','Watch Yoga Nidra','20 min · Sleep video','M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z'],
['breaks','Seated breaks','1–2 min · Chair yoga','M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 8v5l3 2'],
['conditions','Health guides','Four seated routines','M12 20S2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 6-10 12-10 12Z'],
['sounds','Sound studio','Eight calming tracks','M2 10v4m5-8v12m5-16v20m5-15v10m5-7v4']
].map(([id,t,d,path])=>`<a href="#${id}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" aria-hidden="true"><path d="${path}"/></svg><span><strong>${t}</strong><small>${d}</small></span></a>`).join('')+'</section>'
const homescreen=()=>hero()+lanes()+row('Start small','Short lessons','<a href="#library">All videos →</a>')+cards(singles)+'<p class="care">For adults · Clinical and instructor review pending. <a href="#evidence">Safety notes →</a></p>'
const library=()=>head('26 guided videos · 5 short extracts','Practice library','Choose a topic or search for a practice. <a href="#nidra">Watch Yoga Nidra →</a>')+'<div class="tools">'+['All','Short lessons','Chair sessions','Under 6 min'].map((f,i)=>'<button data-filter="'+i+'" class="chip '+(!i?'selected':'')+'" aria-pressed="'+(!i)+'">'+f+'</button>').join('')+'<input type="search" aria-label="Search videos" placeholder="Search by pose or condition"></div><div id="results" aria-live="polite">'+catalogue()+'</div>'
const conditions=()=>head('Four seated sessions','Yoga by condition','Start with the safety notes for your condition. Review the routine with your care team, especially if you have more than one health concern.')+'<div class="notice">These example durations include rest and setup. They are not treatment prescriptions. Clinical review is pending.</div>'+cards(ids.slice(1)) + row('Your next step','How much activity?')+'<p>'+weekly+'</p>'+cite('who')
const settings=()=>head('On this device','Saved practices','Use the bookmark on a video to keep it here. Saved titles can reveal health interests to others using this browser.')+(stored.marks.length?groupCards(stored.marks.filter(k=>keys.includes(k)||Object.hasOwn(volumes,k))):cards([]))+row('Playback','Your preferences')+'<div class="panel"><label><input type="checkbox" id="remember" '+(stored.remember?'checked':'')+'> Remember where I pause on this device</label><p class="muted">Off by default. When enabled, this browser stores video identifiers and playback positions. Turning it off clears positions. Saved titles and progress stay in this browser.</p><button id="clear" class="chip">Clear saved videos and progress</button></div>'
function page(k){
 const i=keys.indexOf(k),short=i>=5,[D,chap,lines]=timeline[k],lesson=short?lessons[i-5]:null,plan=plans[k]
 const extras=short?'<h3>How to practise</h3><p>'+lesson[3]+'</p><details><summary>Textbook and adaptations</summary><p>Swami Satyananda Saraswati, <i>Asana Pranayama Mudra Bandha</i>. '+lesson[5]+'</p></details>':'<h3>Session chapters</h3><p class="muted">Choose a chapter to move to that point.</p>'+chap.map(([s,l])=>'<button data-time="'+s+'" class="line chapter">'+l+'<span>'+clock(s)+'</span></button>').join('')
 const splash=short?'':'<button class="splash" aria-label="Play '+names[i]+'"><span class="picture cover'+i+'"></span><span class="open">▶ &nbsp; Play '+lengthText(k)+' session</span></button>'
 const res=stored.times[k]>3?'<button class="btn" data-time="'+stored.times[k]+'">Resume at '+clock(stored.times[k])+'</button>':''
 return '<div class="intro"><a class="back" href="#library">← Practice library</a><div class="headline" style="margin-top:18px"><h1>'+names[i]+'</h1>'+book(k)+'</div><small>'+focus[i]+' &nbsp; · &nbsp; '+lengthText(k)+' &nbsp; · &nbsp; English narration</small><div class="notice"><b>Before you start</b> &nbsp; '+(short?lesson[4]:plan[2])+' '+safety+'</div></div><div class="split"><div class="viewer"><div class="stage"><video class="'+(short?'short':'')+'" aria-label="'+names[i]+'" src="assets/'+k+'.mp4" controls playsinline preload="metadata" poster="assets/'+(short?k+'.jpg':'dawn.webp')+'"></video>'+splash+'</div><div class="controls">'+res+'<button class="chip" id="restart">↺ Restart</button><a download href="assets/'+k+'.mp4">Download MP4 ↓</a></div><div class="panel" id="mixer" style="margin-top:22px"><h3>Sound settings</h3><div class="controls">'+menu(i)+'<label><input id="solo" type="checkbox"> Voice only</label><button class="chip" id="silent" aria-pressed="false">Mute all</button></div><div class="controls" id="level"><label for="mix">Music level</label><input id="mix" type="range" min="0" max="100" value="66"></div><p class="muted" id="fixed" hidden>This device sets music and voice to the same level. Use its volume buttons, or choose Voice only.</p><p class="muted">Downloads include the original soundtrack. Changing the mix switches to separate audio. Unmute the video to restore its original sound.</p></div></div><aside><div class="panel">'+extras+'<details><summary>Transcript</summary><div class="trans">'+lines.map(([s,l])=>'<button class="line" data-time="'+s+'">'+l+'<span>'+clock(s)+'</span></button>').join('')+'</div></details></div>'+(short?'':'<div class="panel"><h3>How often?</h3><p>'+plan[3]+'</p><h3>What the evidence says</h3><p>'+plan[4]+'</p><p class="muted">Sample duration · Clinical review pending</p>'+cite(...plan[6])+'</div>')+'</aside></div>'+row('Explore','More to practise')+cards((short?singles.filter(x=>x!==k).concat('daily'):k==='daily'?singles:['lesson1']))
}
function evidence(){return head('Editorial notes','Evidence & safety','The textbook informs our movement cues. We use clinical sources to describe possible benefits, limitations and precautions.')+'<div class="split"><section><div class="panel"><h3>Our movement reference</h3><p>Swami Satyananda Saraswati, <i>Asana Pranayama Mudra Bandha</i>. Printed page numbers in the supplied edition.</p><ul><li>Goolf Naman · pp. 25–26</li><li>Mushtika Bandhana · p. 37</li><li>Kehuni Naman · p. 40</li><li>Trikonasana · pp. 152–155</li><li>Natural breathing · p. 372</li></ul><p>We shorten repetitions, use an easier reach, support the forearms for hand movements, and offer chair adaptations. We omit breath retention. The NHS seated exercises inform the chair-based ankle movement.</p></div><div class="panel"><h3>Where the minutes come from</h3><p>Our timing includes setup, instruction and pauses. The videos illustrate possible routines for adults. No particular sequence or number of minutes here is proven to treat a disease.</p><p>'+weekly+'</p></div><div class="panel"><h3>Safety & review</h3><p>'+safety+'</p><p>These videos use simplified animation and synthetic narration. Instructor checks of movement and clinical review of condition-specific guidance are still pending. Follow individual advice from your care team.</p></div></section><div class="panel"><h3>Clinical sources</h3>'+cite(...Object.keys(refs))+'</div></div>'}
const missing=()=>head('Page not found','We can’t find that page','The link may be mistyped or out of date.')+'<div class="flex"><a class="btn" href="#library">Browse all videos</a><a href="#home">Go to the home page</a></div>'
let cleanup=()=>{},filter=0
// Remember scroll position, open topics and library filters per history entry, so Back returns to the same place.
let views={},entry
try{views=JSON.parse(sessionStorage.getItem('nilaViews'))||{}}catch{}
history.scrollRestoration='manual'
function remember(){if(entry)views[entry]={y:scrollY,filter,q:$('input[type=search]')?.value||'',open:all('#main details').map(d=>d.open)}}
addEventListener('pagehide',()=>{remember();try{sessionStorage.setItem('nilaViews',JSON.stringify(views))}catch{}})
function mark(){all('[data-filter]').forEach(x=>{const on=+x.dataset.filter===filter;x.classList.toggle('selected',on);x.setAttribute('aria-pressed',on)})}
function mountSound(){
 const a=new Audio(),btn=$('#listen')
 function stop(){a.pause();btn.innerHTML='▶ &nbsp; Listen';$('.wave').classList.remove('playing')}
 function start(){a.src='assets/mood'+$('#mood').value+'.mp3';a.loop=true;a.play().then(()=>{btn.textContent='Ⅱ   Pause';$('.wave').classList.add('playing')}).catch(stop)}
 btn.onclick=()=>a.paused?start():stop()
 $('#mood').onchange=()=>{if(!a.paused)start()}
 cleanup=stop
}
function mountVideo(k){
 const v=$('video'),voice=new Audio(),m=$('#mood'),mix=$('#mix'),solo=$('#solo'),a=new Audio()
 const splash=$('.splash')
 if(splash){splash.onclick=()=>v.play().catch(()=>splash.remove());v.addEventListener('play',()=>splash.remove(),{once:true})}
 const chap=all('.chapter')
 let custom=false,orig=v.volume,last=-1
 a.loop=true
 let quiet=false
 // The separate voice and music files load only once the sound settings are used.
 function load(){
  if(!voice.src)voice.src='assets/'+k+'.m4a'
  if(!a.src.endsWith('mood'+m.value+'.mp3'))a.src='assets/mood'+m.value+'.mp3'
 }
 // iPhone and iPad ignore volume changes from web pages, so silence uses muted and the level slider is hidden there.
 a.volume=.5
 if(a.volume!==.5){$('#level').hidden=true;$('#fixed').hidden=false}
 $('#mixer').onpointerdown=$('#mixer').onfocusin=load
 function levels(){a.muted=quiet||solo.checked;voice.muted=quiet;a.volume=mix.value/100*orig;voice.volume=orig}
 function silentLabel(){$('#silent').textContent=quiet?'Restore sound':'Mute all';$('#silent').setAttribute('aria-pressed',quiet)}
 $('#silent').onclick=()=>{quiet=!quiet;silentLabel();if(custom)levels();else v.muted=quiet}
 function sync(){
  if(!custom||v.paused||v.ended){voice.pause();a.pause();return}
  levels();voice.currentTime=v.currentTime;a.currentTime=v.currentTime%72
  for(const x of [voice,a]){x.playbackRate=v.playbackRate;x.play().catch(()=>{})}
 }
 function choose(){
  if(!custom){quiet=v.muted;silentLabel();orig=v.volume;custom=true;v.muted=true}
  load();levels();sync()
 }
 m.onchange=()=>{solo.checked=false;choose()};solo.onchange=choose;mix.oninput=()=>{if(!custom)choose();levels()}
 v.onvolumechange=()=>{if(!custom||!v.muted){quiet=v.muted;silentLabel()}if(custom&&!v.muted){custom=false;voice.pause();a.pause();m.value=keys.indexOf(k);solo.checked=false;mix.value=66}}
 v.onplaying=v.onseeked=v.onratechange=sync
 v.onpause=v.onwaiting=v.onseeking=()=>{a.pause();voice.pause()}
 v.ontimeupdate=()=>{
  const t=v.currentTime
  if(custom&&!v.seeking&&!v.paused&&Math.abs(t-voice.currentTime)>.4&&voice.readyState>=2)voice.currentTime=t
  if(stored.remember&&Math.floor(t)!==last){last=Math.floor(t);stored.times[k]=last;persist()}
  chap.forEach((el,i)=>el.classList.toggle('current',+el.dataset.time<=t&&(!chap[i+1]||+chap[i+1].dataset.time>t)))
 }
 v.onended=()=>{delete stored.times[k];persist()}
 function jump(t){v.currentTime=t;v.play().catch(()=>{});v.scrollIntoView({block:'center'})}
 all('[data-time]').forEach(b=>b.onclick=()=>jump(+b.dataset.time));$('#restart').onclick=()=>jump(0)
 cleanup=()=>{v.pause();voice.pause();a.pause();v.removeAttribute('src');v.load()}
}
function search(){
 const q=$('input[type=search]').value.trim().toLowerCase()
 $('#results').innerHTML=catalogue(q,filter)
}
function render(){
 remember();cleanup();cleanup=()=>{}
 if(!history.state?.id)history.replaceState({id:Date.now()+'-'+Math.random()},'')
 entry=history.state.id
 const view=views[entry]||{y:0,filter:0,q:'',open:[]}
 const k=location.hash.slice(1)||'home',i=keys.indexOf(k)
 $('#main').dataset.page=k;$('#main').innerHTML=k==='sleep'?sleepRoom():Object.hasOwn(volumes,k)?lessonPlayer(k):i>=0?page(k):k==='guides'?education():k==='breaks'?pauses():k==='library'?library()+strips():k==='sounds'?head('Audio','Sound studio','Choose a track and press Listen. Adjust the volume on your device.')+soundPanel().replace(/<div class="eyebrow">.*?<div class="controls">/,'<div class="controls">')+nightLink():k==='conditions'?conditions():k==='saved'?settings():k==='evidence'?evidence():k==='about'?aboutNila():k==='home'?homescreen():missing()
 document.title=(i>=0?names[i]:$('h1').textContent)+' · Nila'
 all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(i>=0||Object.hasOwn(volumes,k)?'library':k)))
 if(k==='sleep'||Object.hasOwn(volumes,k))attachSeries(k)
 if(i>=0)mountVideo(k)
 if($('#listen'))mountSound()
 if(k==='saved'){
  $('#remember').onchange=e=>{stored.remember=e.target.checked;if(!stored.remember)stored.times={};persist()}
  $('#clear').onclick=()=>{stored.marks=[];stored.times={};persist();render()}
 }
 if(k==='library'){
  filter=view.filter;$('input[type=search]').value=view.q;$('input[type=search]').oninput=search
  all('[data-filter]').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;mark();search()})
  mark();if(filter||view.q)search()
 }
 const heroEl=$('.hero')
 if(heroEl&&!matchMedia('(prefers-reduced-motion: reduce)').matches)heroEl.onpointermove=e=>{heroEl.style.setProperty('--dx',((e.clientX/innerWidth)-.5)*12+'px')}
 all('#main details').forEach((d,n)=>{if(n in view.open)d.open=view.open[n]})
 window.scrollTo({top:view.y,behavior:'instant'});$('#main').focus({preventScroll:true})
 scrollProgress()
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(b){const k=b.dataset.save;stored.marks=stored.marks.includes(k)?stored.marks.filter(x=>x!==k):[...stored.marks,k];persist();if(location.hash==='#saved')render();else{b.outerHTML=book(k);$('[data-save="'+k+'"]').focus({preventScroll:true})}}})
$('.skip').onclick=e=>{e.preventDefault();$('#main').focus({preventScroll:true});scrollTo(0,0)}
function scrollProgress(){const h=$('.hero');if(h&&!document.body.classList.contains("quiet")&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&scrollY<innerHeight)h.style.setProperty('--dy',Math.min(scrollY*.04,11)+'px');$('#reading').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}
addEventListener('scroll',scrollProgress,{passive:true});window.onhashchange=render;persist();render()

function aboutNila(){return head('Developed by Dr. Sony','About Nila','Nila is a place to practise yoga, listen to music and take a quiet moment, even on a busy day.')+`<section class="meaning"><div><h2 lang="sa">नील · Nīla</h2><p>In Sanskrit, <em>nīla</em> means blue or deep blue. The deep blue figure in our logo sits quietly beneath a golden arc, a reminder to pause and move at your own pace.</p></div><div><h2>A practice that fits</h2><p>Some days you have time for a full routine. Other days, a minute in a chair may be enough. Choose a <a href="#breaks">seated movement</a> or browse the <a href="#library">practice library</a> for illustrated exercises, spoken cues and transcripts.</p></div></section><p class="notice">These educational previews are for adults. Clinical and instructor review is pending. Discuss condition-specific exercises with your care team. <a href="#evidence">Evidence and safety →</a></p>`}