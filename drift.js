(()=>{
const main=document.querySelector('#main'), reduced=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)')
const stop=()=>reduced.matches||document.body.classList.contains('quiet')||document.body.classList.contains('cinema')
const group='.intro,.hero>div:first-child,.quick a,.tile,.row,.sound,.notice,.panel,.edu article,.meaning>div,.tools,.empty,.paths a,.readgrid article,.newgrid a,.tracks button,.aboutHero,.ritual,.jump,.pickhead,main>p,main>details,main>h2,main>h3,main>ul,footer .wrap'
const surface='.hero,.vista,.sound,.quick a,.tile .art,.paths a,.newgrid a,.readgrid article,.edu article,.panel,.meaning>div,.tracks button,.aboutHero,.notice'
let observer,active,frame=0,scrollFrame=0,x=0,y=0,tx=0,ty=0,hero,animations=new Set()
const ease='cubic-bezier(.19,1,.22,1)'
function play(n,frames,duration,delay=0){
 if(stop()||!n.animate)return
 const a=n.animate(frames,{duration,delay,easing:ease,fill:'backwards'})
 animations.add(a);a.onfinish=a.oncancel=()=>animations.delete(a)
}
function arrive(n,delay){
 if(n.matches(':focus-within')||n.querySelector('video'))return
 play(n,[{opacity:.2,translate:'0 24px'},{opacity:1,translate:'0 0'}],810,delay)
}
function release(){
 cancelAnimationFrame(frame);frame=0
 if(active){active.classList.remove('illuminated');for(let key of ['--leanX','--leanY','--lightX','--lightY'])active.style.removeProperty(key)}
 active=null
}
function animateLight(){
 frame=0;if(!active||stop())return release()
 x+=(tx-x)*.19;y+=(ty-y)*.19
 const s=active.style
 s.setProperty('--lightX',x.toFixed(2)+'%');s.setProperty('--lightY',y.toFixed(2)+'%')
 s.setProperty('--leanX',((50-y)*.055).toFixed(2)+'deg');s.setProperty('--leanY',((x-50)*.065).toFixed(2)+'deg')
 if(Math.abs(tx-x)+Math.abs(ty-y)>.18)frame=requestAnimationFrame(animateLight)
}
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!fine.matches||stop())return
 const n=e.target.closest(surface)
 if(n!==active){release();if(!n||n.querySelector('video'))return;active=n;active.classList.add('illuminated');x=y=50}
 if(!active)return
 const r=active.getBoundingClientRect()
 tx=100*(e.clientX-r.left)/r.width;ty=100*(e.clientY-r.top)/r.height
 if(!frame)frame=requestAnimationFrame(animateLight)
},{passive:true})
window.addEventListener('blur',release);document.documentElement.addEventListener('pointerleave',release)
function scroll(){
 if(scrollFrame)return
 scrollFrame=requestAnimationFrame(()=>{
  scrollFrame=0
  document.body.classList.toggle('pastTop',scrollY>14)
  if(active&&!active.matches(':hover'))release()
  if(!hero||stop())return
  hero.style.setProperty('--depth',Math.min(26,scrollY*.058)+'px')
 })
}
function bind(){
 release();observer?.disconnect();animations.forEach(a=>a.cancel());animations.clear()
 hero=main.querySelector('.hero');scroll()
 if(stop())return
 const seen=new WeakSet()
 observer=new IntersectionObserver(entries=>{
  let row=-1000,slot=0
  for(const e of entries){
   if(!e.isIntersecting||seen.has(e.target))continue
   seen.add(e.target);observer.unobserve(e.target)
   if(Math.abs(row-e.boundingClientRect.top)>32)slot=0
   row=e.boundingClientRect.top
   if(row>=-20)arrive(e.target,Math.min(3,slot++)*72)
  }
 },{threshold:.025})
 document.querySelectorAll(group).forEach(n=>observer.observe(n))
}
main.addEventListener('toggle',e=>{if(e.target.open)for(const n of e.target.children)if(n.tagName!=='SUMMARY')play(n,[{opacity:.4,translate:'0 -6px'},{opacity:1,translate:'0 0'}],430)},true)
main.addEventListener('click',e=>{
 const b=e.target.closest('button,.btn');if(!b||b.closest('.stage'))return
 play(b,[{scale:'.97'},{scale:'1'}],320)
})
new MutationObserver(bind).observe(main,{childList:true})
new MutationObserver(()=>{if(stop()){release();observer?.disconnect();animations.forEach(a=>a.cancel())}}).observe(document.body,{attributes:true,attributeFilter:['class']})
reduced.addEventListener('change',bind)
window.addEventListener('scroll',scroll,{passive:true})
document.querySelector('.motionBtn')?.addEventListener('click',()=>{if(!stop())bind()})
bind()
})()
