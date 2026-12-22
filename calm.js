const breaksList=['Open and soften your hands','Seated ankle bends','Easy elbow bends','A quiet breath','Rest and return']
const starts=[60,120,240,360,480]
const strips=()=>`<div class="quick"><a href="#breaks"><small>01　 /　 QUICK PRACTICES</small>One or two minutes <span>↗</span></a><a href="#guides"><small>02　 /　 PATIENT EDUCATION</small>Printable safety guides <span>↗</span></a></div>`
function education(){return head('Patient education · For adults','Before you practise','Share these cards with your care team. Print a copy to keep beside your chair.')+`<button class="btn" onclick="window.print()">Print guides or save PDF</button><div class="edu">`+[
['Set up your chair','Use a firm chair without wheels. Sit with both feet flat. Clear space for your arms.','Avoid chairs that slide or tip. Skip movements that feel unsteady.','NHS sitting exercises','https://www.nhs.uk/live-well/exercise/sitting-exercises/'],
['Move at your pace','Start with a small movement. Breathe comfortably. Pause whenever you need to.','Avoid forcing a stretch, holding your breath or pushing through pain. Ask your clinician about modifications.','NCCIH yoga safety','https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety'],
['If you have diabetes','Check your feet. Follow your care plan for glucose checks and keep a fast source of sugar nearby if you are at risk of lows.','If you feel shaky or confused, stop and follow your low glucose plan. Avoid exercise with a foot wound until your clinician advises you.','CDC activity guidance','https://www.cdc.gov/diabetes/living-with/physical-activity.html'],
['When to stop','Stop if you feel dizzy, develop pain or become unusually short of breath. Seek emergency help for chest pain, fainting or severe breathing difficulty.','Do not finish a set just to keep up with the guide. Let your care team know about new symptoms.','NHS chest pain','https://www.nhs.uk/symptoms/chest-pain/']
].map(([title,a,b,label,url],i)=>`<article><small>NILA　 /　 0${i+1}</small><h2>${title}</h2><strong>Do</strong><p>${a}</p><strong>What to avoid</strong><p>${b}</p><a href="${url}" target="_blank" rel="noopener">${label} ↗</a></article>`).join('')+'</div><p>For education only · Clinical and instructor review pending.</p>'}
function pauses(){return head('Five extracts · English narration','A seated pause','Short edits from the diabetes session. Read the safety notes before starting. Use a stable chair without wheels and stop if you feel unwell.')+`<a class="chip" href="#diabetes">Read safety notes and see full session ↗</a><div class="edu">`+breaksList.map((title,i)=>`<article><small>0${i+1}　 /　 ${i?2:1} MIN</small><h2>${title}</h2><video controls playsinline preload="none" aria-label="${title}" poster="assets/pause${i}.jpg" src="assets/pause${i}.mp4"><track default kind="captions" srclang="en" label="English" src="assets/pause${i}.vtt"></video><details><summary>Read transcript</summary>${timeline.diabetes[2].filter(([t])=>t>=starts[i]&&t<(starts[i+1]||600)).map(([t,s])=>'<p>'+s+'</p>').join('')}</details></article>`).join('')+'</div>'}
document.addEventListener('play',e=>{if(e.target.matches('.edu video'))document.querySelectorAll('.edu video').forEach(v=>{if(v!==e.target)v.pause()})},true)
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let a=e.target.closest('.quick a');if(!a)return;let r=a.getBoundingClientRect();a.style.setProperty('--x',(e.clientX-r.left)+'px');a.style.setProperty('--tilt',((e.clientX-r.left)/r.width-.5)*4+'deg')})
const heroArt=()=>`<svg class="mist" viewBox="0 0 1000 180" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="ribbon"><stop stop-color="#b9ffdf" stop-opacity="0"/><stop offset=".58" stop-color="#98ffef"/><stop offset="1" stop-color="#ffdda4"/></linearGradient></defs>${Array.from({length:6},(_,i)=>`<path d="M-100 130 Q210 ${175-i*5} 500 ${116+i*5} T1150 ${62+i*11}" fill="none" stroke="url(#ribbon)" stroke-width="1.3" opacity="${.65-i*.085}"/>`).join('')}</svg>`
const motionBtn=document.createElement('button')
motionBtn.className='motionBtn'
document.querySelector('header .logo').after(motionBtn)
function updateMotion(paused){
 document.body.classList.toggle('quiet',paused)
 motionBtn.textContent=paused?'▷':'Ⅱ'
 motionBtn.title=paused?'Resume motion':'Pause motion'
 motionBtn.setAttribute('aria-label',motionBtn.title)
}
updateMotion(false)
motionBtn.onclick=()=>updateMotion(!document.body.classList.contains('quiet'))