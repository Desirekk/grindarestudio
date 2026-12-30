(() => {
const $=sel=>document.querySelector(sel)
const all=sel=>[...document.querySelectorAll(sel)]
const menu=$('.menu')
function toggleMenu(open){
 menu.setAttribute('aria-expanded',open)
 $('#nav').classList.toggle('shown',open)
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')==='false')
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggleMenu(false)})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}
})
const filters=all('[data-filter]')
for(const btn of filters)btn.onclick=()=>{
 for(const b of filters)b.setAttribute('aria-pressed',b===btn)
 for(const row of all('.headline'))row.hidden=btn.dataset.filter!=='All'&&row.dataset.game!==btn.dataset.filter
}
const copy=$('.copy-mail')
if(copy)copy.onclick=async()=>{
 try{await navigator.clipboard.writeText(copy.dataset.mail);copy.textContent='Email address copied'}
 catch{
 const range=document.createRange();range.selectNodeContents($('.mail'))
 const s=window.getSelection();s.removeAllRanges();s.addRange(range)
 copy.textContent=document.execCommand('copy')?'Email address copied':'Email selected. Copy to clipboard.'
 }
}
const box=$('.machine')
if(!box)return
const home=$('.home-screen'),dialog=$('dialog'),picks=all(home?'[data-pick]':'.tabs button')
const name=$('.detail')?.dataset.product
let current=picks.findIndex(b=>b.getAttribute('aria-pressed')==='true')
const media=$('.viewer img')
function show(index){
 current=(index+picks.length)%picks.length
 picks.forEach((el,j)=>el.setAttribute('aria-pressed',j===current))
 const pick=picks[current]
 if(home){
 all('.slide').forEach((s,i)=>s.hidden=i!==current)
 const link=$('.selection a')
 link.href=home.href=pick.dataset.page
 link.firstChild.textContent='Explore '+pick.textContent
 home.setAttribute('aria-label',link.firstChild.textContent)
 }else{
 media.src=pick.dataset.src
 media.alt=name+' · '+pick.textContent
 $('.viewer').setAttribute('aria-label','Enlarge '+pick.textContent)
 if(dialog.open)refresh()
 }
}
function refresh(){
 $('dialog img').src=media.src
 $('dialog img').alt=media.alt
 $('dialog span').textContent=media.alt
}
function open(){
 if(home){home.click();return}
 dialog.showModal()
 refresh()
}
picks.forEach((pick,i)=>pick.onclick=()=>show(i))
if(home){
 const pick=new URLSearchParams(location.search).get('pick')
 if(pick&&picks[Number(pick)])show(Number(pick))
}
all('[data-step]').forEach(b=>b.onclick=()=>show(current+Number(b.dataset.step)))
$('.homekey').onclick=()=>home?show(1):location.assign('index.html')
$('[data-action]').onclick=open
if(dialog){
 $('.viewer').onclick=open
 $('.close').onclick=()=>dialog.close()
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
 const monitor=$('.monitor img')
 const features=all('[data-shot]')
 features.forEach(b=>b.onclick=()=>{
 features.forEach(k=>k.setAttribute('aria-pressed',b===k))
 monitor.src=b.dataset.shot;monitor.alt=name+' · '+b.dataset.label
 $('.monitor').setAttribute('aria-label','Enlarge '+b.dataset.label)
 })
 $('.monitor').onclick=()=>{show(picks.findIndex(b=>b.dataset.src===monitor.getAttribute('src')));open()}
}
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return
 if(!dialog?.open&&!e.target.closest('.machine,.picker,.tabs')){
 const bounds=box.getBoundingClientRect()
 if(e.target!==document.body||bounds.bottom<0||bounds.top>innerHeight)return
 }
 e.preventDefault()
 show(current+(e.key==='ArrowRight'?1:-1))
 if(picks.includes(e.target))picks[current].focus({preventScroll:true})
})
let start
box.addEventListener('touchstart',e=>start=e.touches[0],{passive:true})
box.addEventListener('touchend',e=>{
 if(!start)return
 const dx=e.changedTouches[0].clientX-start.clientX
 const dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4){e.preventDefault();show(current+(dx<0?1:-1))}
 start=null
})
if(home&&matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 box.onpointermove=e=>{
 const r=box.getBoundingClientRect()
 box.style.setProperty('--x',(e.clientX-r.left)/r.width-.5)
 box.style.setProperty('--y',(e.clientY-r.top)/r.height-.5)
 }
 box.onpointerleave=()=>{box.style.setProperty('--x',0);box.style.setProperty('--y',0)}
}
})()
