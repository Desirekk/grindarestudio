(() => {
 'use strict'
 const script = document.currentScript
 if (!script) return
 // Bez paska w aplikacjach (Steam, Electron) i w osadzonych oknach
 if (!script.dataset.demo && (window.top !== window || /Electron|Steam|Valve|\bOBS\b/i.test(navigator.userAgent))) return
 if (document.body) mount()
 else document.addEventListener('DOMContentLoaded', mount, {once:true})

 function mount() {
 const host = script.dataset.mount ? document.getElementById(script.dataset.mount) : document.createElement('div')
 if (!host || host.shadowRoot) return
 if (!host.isConnected) document.body.append(host)
 const option = name => host.dataset[name] ?? script.dataset[name]
 const mobile = matchMedia('(max-width: 730px)')
 const motion = matchMedia('(prefers-reduced-motion: reduce)')
 const spacer = document.createElement('div')
 spacer.setAttribute('aria-hidden','true')
 spacer.style.cssText = 'display:block;height:0;flex:none;pointer-events:none;padding:0;border:0;margin:0'
 document.body.prepend(spacer)
 host.style.cssText += ';display:block;position:fixed;inset:0;z-index:2147483646;pointer-events:none;margin:0;padding:0;border:0;width:auto;height:auto;'

 const products=[["Grindveil","https://grindveil.com","#cd9aff"],["Boneborn","https://boneborn.com/en/","#ffbd47"],["NANOSTRIKE","https://playnanostrike.com","#6fe1ff"],["Glassong","https://glassong.com","#4fe0cf"],["Chat Arena","https://chatarena.win","#ffbd52"],["AlbionOracle","https://albionoracle.com","#ff9283"],["TibiaVault","https://tibiavault.com","#ffcd76"]]
 const src=id=>new URL('media/'+(id==='i3'?'glassong':id)+'.webp',script.src).href
 const root=host.attachShadow({mode:'open'})
 const get=s=>root.querySelector(s)
 const css=`
 :host{all:initial;pointer-events:none}
 *{box-sizing:border-box}
 section{font:700 14px/1 Arial,sans-serif;letter-spacing:normal;direction:ltr;text-align:center;color:#201f21;--amber:#ffb621;--rail:40px;--side:44px;--length:150px;--angle:0deg;--x:0px;--y:12px;pointer-events:none}
 a,button{color:inherit;text-decoration:none;font:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
 button{padding:0;border:none;background:none}
 :focus-visible{outline:2px solid #5acbff;outline-offset:-2px}
 img{display:block;object-fit:contain;user-select:none;pointer-events:none}
 .dock,.handle,nav{position:absolute;pointer-events:auto;transition:opacity .18s,transform .25s cubic-bezier(.22,.8,.28,1),visibility .25s}
 .dock{z-index:2;display:grid;place-items:center}
 .bottom .dock{bottom:calc(19px + env(safe-area-inset-bottom));left:50%;translate:-50%;width:min(486px,96%)}
 .controller{position:relative;width:100%;height:54px;background:linear-gradient(155deg,#fffdf3 4%,#eeeae1 46%,#fffef8 73%,#ddd9d1);border-radius:17px 21px 20px 18px;box-shadow:inset 1px 2px 2px white,inset -2px -3px 4px #b1a796,0 2px #c9bda9,0 3px #85796a,0 5px #afa28e,0 6px 1px #3e3832,0 9px 8px #0008,0 14px 26px #0005;display:grid;grid-template-columns:13% 32% 35% 11% 9%;align-items:center}
 .bottom .controller:before{content:"";position:absolute;width:42px;height:4px;bottom:-5px;left:calc(50% - 21px);background:repeating-linear-gradient(90deg,#564e43 0 3px,transparent 3px 6px)}
 .controller>i{display:grid;place-items:center;position:relative;height:100%}
 .controller>i:first-child,.hide{border-right:1px solid #c5bfb4;box-shadow:1px 0 white}
 .controller>i:nth-child(4){border-left:1px solid white;box-shadow:-1px 0 #c5bfb4}

 .stick{width:32px;height:32px;position:relative;border-radius:50%;background:#101013;box-shadow:0 -1px 2px #615c55,0 1px 2px white}
 .stick:before{content:"";position:absolute;inset:-1px 3px 4px 1px;background:radial-gradient(circle,#3c3b40 15%,#27262a 49%,#55545b 53%,#151416 62%,transparent 64%),repeating-conic-gradient(#27262b 0 3deg,#737074 3deg 5deg);box-shadow:0 3px 2px #0c0c10,0 5px 5px #0008,inset 1px 1px 1px #fff6;border-radius:50%;transition:transform .3s}
 .open .stick:before{transform:translate(2px,2px)}
 .face{display:grid;grid-template-columns:repeat(3,11px);grid-template-rows:repeat(3,10px);margin-top:-3px}
 .face b{width:12px;height:12px;border-radius:50%;background:linear-gradient(135deg,#535155,#18161b);box-shadow:inset 1px 1px 1px #fff5,0 2px 0 #151416,0 3px 3px #0008;transition:transform .2s}
 .face b:nth-child(1){grid-column:2}
 .face b:nth-child(2){grid-area:2/1}
 .face b:nth-child(3){grid-area:2/3;background:linear-gradient(#ffd355,#f09000);box-shadow:inset 1px 1px 1px #fff6,0 2px #773f05,0 3px 3px #0008}
 .face b:nth-child(4){grid-area:3/2}
 .open .face b:nth-child(3){transform:translateY(1px);box-shadow:0 1px 0 #713808,0 0 9px #ffae00}
 .studio,.switch{display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;letter-spacing:-.025em}
 .studio{height:100%;font-size:15px}
 .studio img{height:24px;width:21px;transition:transform .22s}
 .studio:hover img{transform:rotate(-9deg)}
 .switch{border-radius:10px;margin-right:9px;height:38px;color:#ffca55;position:relative;background:linear-gradient(126deg,#fff1 27%,transparent 27.5%),linear-gradient(#131316,#29272a);box-shadow:inset 0 1px 4px #000,0 -1px 2px #817b75,0 1px 1px white;border:2px solid #161518;overflow:hidden}
 .switch img{width:28px;height:28px}
 .switch span{min-width:80px;text-shadow:0 0 12px #ffad2233}
 .switch svg{width:16px;transition:transform .35s}
 .switch:hover{color:#ffe7b6}
 .switch:after{content:"";position:absolute;inset:0;transform:translateX(-110%);background:linear-gradient(115deg,transparent 30%,#fff2 48%,transparent 66%);transition:transform .5s}
 .switch:hover:after{transform:translateX(110%)}
 .open .switch svg{transform:rotate(180deg)}
 .open .switch img{animation:flash .35s}
 @keyframes flash{50%{filter:brightness(1.6);transform:scale(.85)}}
 .switch{min-width:0;margin:0 7px 0 0}
 .switch svg,.hide svg{height:18px;width:18px;flex:none;rotate:var(--angle)}
 .switch span{min-width:0;flex:1}
 .switch img{flex:none}
 .switch{padding:0 6px;gap:4px}
 .hide{color:#383339;border:0;box-shadow:inset 1px 0 #c5bfb4,inset 2px 0 white;align-self:stretch;border-radius:0 16px 16px 0}
 .hide:hover,.hide:focus-visible{background:#d0c4ad66;color:#131215}
 .hide svg{rotate:calc(var(--angle) + 180deg);width:21px;height:21px}
 .handle{display:grid;place-items:center;width:44px;height:32px}
 .handle span{display:flex;align-items:center;justify-content:center;gap:4px;width:44px;height:20px;background:linear-gradient(#fffef6,#e6ddcb);box-shadow:inset 0 -2px 2px #ac9c86,0 2px 4px #0009;border-radius:0 0 9px 9px}
 .handle img{width:13px;height:15px}
 .handle svg{width:13px;height:13px;rotate:var(--angle)}
 .handle:hover span{background:#fff}
 .top{--angle:180deg;--y:-12px}
 .top .handle,.bottom .handle{left:clamp(22px,var(--handle-offset),calc(100% - 22px));translate:-50%}
 .top .handle{top:0;align-items:start}
 .bottom .handle{bottom:0;align-items:end}
 .bottom .handle span{border-radius:9px 9px 0 0}
 .top .dock{inset:0 0 auto;height:var(--rail);background:linear-gradient(180deg,#424248,#242329 70%,#1e1d21);box-shadow:inset 0 1px #ffffff32,inset 0 -1px #060608,0 2px 6px #0004}
 .top .controller{width:min(420px,98%);height:calc(var(--rail) - 5px);border-radius:12px;box-shadow:inset 1px 1px 1px white,inset -1px -2px 3px #baae98,0 1px #887a63,0 2px 4px #000c;grid-template-columns:10% 33% 37% 11% 9%;font-size:13px}
 .top .studio{font-size:13px}
 .top .studio img{width:16px;height:20px}
 .top .switch{height:calc(var(--rail) - 12px);margin-right:5px;gap:4px;padding:0 6px;border-radius:7px}
 .top .switch img{width:24px;height:24px}
 .top .stick,.top .face{scale:.69}
 .top .controller:before,.top .controller:after,nav:before,nav:after{content:"";position:absolute;top:12px;width:16%;height:9px;background:radial-gradient(#09090a 27%,#606066 42%,transparent 50%) 0 0/5px 5px;pointer-events:none}
 .top .controller:before{right:105%}.top .controller:after{left:105%}
 .left{--angle:90deg;--x:-14px;--y:0px}
 .right{--angle:-90deg;--x:14px;--y:0px}
 .side .dock,.side .handle{top:clamp(calc(var(--length)/2),var(--offset),calc(100% - var(--length)/2));translate:0 -50%}
 .left .dock,.left .handle{left:0}
 .right .dock,.right .handle{right:0}
 .side .dock{width:var(--side);height:var(--length)}
 .side .controller{height:100%;grid-template-columns:100%;grid-template-rows:28% 44% 6% 22%;border-radius:0 15px 15px 0;box-shadow:inset 0 1px white,inset 0 -3px 3px #ab9c82,0 2px #675f51,0 4px 9px #0008}
 .right .controller{border-radius:15px 0 0 15px}
 .side .controller>i:first-child,.side .studio span,.side .switch span,.side .face{display:none}
 .side .studio img{height:23px;width:20px}
 .side .switch{height:100%;flex-direction:column;gap:3px;margin:0 4px;padding:0;border-radius:9px}
 .side .switch img{width:32px;height:32px}
 .side .controller>i:nth-child(4){border:none;box-shadow:none;background:repeating-linear-gradient(90deg,#6a6256 0 2px,transparent 2px 5px) center/22px 3px no-repeat}
 .side .hide{border-radius:0 0 12px 0;box-shadow:inset 0 1px #bfb7ae,inset 0 2px white}
 .right .hide{border-radius:0 0 0 12px}
 .side .handle{height:44px;width:32px;justify-items:start}
 .side .handle span{flex-direction:column;width:20px;height:44px;border-radius:0 9px 9px 0}
 .right .handle{justify-items:end}
 .right .handle span{border-radius:9px 0 0 9px}
 .folded .dock,section:not(.folded) .handle,section:not(.open) nav{opacity:0;visibility:hidden;pointer-events:none;transform:translate(var(--x),var(--y))}
 nav{width:min(864px,96%);padding:40px 26px 22px;max-height:calc(100% - 90px);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#97918b #242329;border-radius:27px;background:linear-gradient(110deg,#fff1,transparent 26%,transparent 75%,#0001),radial-gradient(ellipse at top,var(--glow),transparent 44%),linear-gradient(#37373d,#212126 72%);box-shadow:inset 0 2px 2px #ffffff55,inset 0 -2px 2px #101015,0 1px #67666a,0 4px #151416,0 6px #383739,0 7px 1px #08080a,0 14px 24px #0008;display:flex;justify-content:space-evenly}
 nav:before{left:6%}nav:after{right:6%}
 .bottom nav,.top nav{left:50%;translate:-50%}
 .top nav{top:calc(var(--rail) - 3px);padding-top:28px;border-radius:0 0 27px 27px}
 .bottom nav{bottom:calc(22px + env(safe-area-inset-bottom));max-height:calc(100% - 70px - env(safe-area-inset-bottom))}
 .bottom.open .dock{transform:translateY(calc(15px - var(--tray)))}
 .side nav{width:min(190px,calc(100% - var(--side) - 10px));max-height:calc(100% - 28px);padding:8px 18px 12px;flex-direction:column;justify-content:start;border-radius:20px;top:var(--panel-top)}
 .left nav{left:calc(var(--side) - 6px);padding-left:24px}
 .right nav{right:calc(var(--side) - 6px);padding-right:24px}
 .side nav:before,.side nav:after{display:none}
 .side nav a{width:100%;flex-direction:row;gap:15px;min-height:46px;justify-content:flex-start;font-size:14px;padding:0 3px}
 .side .key{width:34px;flex:none}

 nav a{width:14.285%;color:#faf7ed;display:flex;align-items:center;flex-direction:column;gap:17px;font-size:13px;letter-spacing:-.02em}

 .key{width:clamp(52px,8vw,67px);aspect-ratio:1;border-radius:24%;display:grid;place-items:center;position:relative;background:linear-gradient(150deg,#fffef6 4%,#f0eade 67%,#e2dccc);box-shadow:inset 1px 2px 2px white,inset -2px -3px 4px #b4aea2,0 3px #b8ab96,0 5px #887c69,0 6px 0 2px #100f13,0 11px 9px #0008;transition:transform .22s,box-shadow .22s}
 .key img{width:70%;height:70%;filter:drop-shadow(0 2px 2px #2b160655);transition:transform .24s}
 nav a:hover .key,nav a:focus-visible .key{transform:translateY(-4px)}
 nav a:hover .key img{transform:scale(1.08)}
 nav a[aria-current],nav a:hover{color:var(--amber)}
 nav a[aria-current] .key{background:linear-gradient(140deg,#242327,#414146);box-shadow:0 0 0 2px #0d0c0e,inset 0 3px 4px #09090b,inset 0 -2px 1px #58575b,0 3px 1px #0d0d10,0 0 14px var(--glow);transform:translateY(4px)}
 [aria-current] .key:after{content:"";position:absolute;bottom:6%;width:26%;height:3px;background:#ffe377;border-radius:8px;box-shadow:0 0 6px orange}
 nav a:active .key{transform:translateY(5px)}
 nav a{flex-shrink:0;justify-content:center}
 nav a[aria-current] img{transform:translateY(-3%)}
 .key{width:clamp(52px,8vw,67px)}
 @media(max-width:730px){
 section{--rail:36px;--side:32px;--length:136px}
 .top .handle,.top .handle span{width:36px}
 .side .switch{margin:0 2px}
 .side .switch img{width:25px;height:25px}
 .side .studio img{height:20px;width:17px}
 .side .controller{grid-template-rows:26% 43% 7% 24%}
 .side nav a{min-height:56px}
 .side .key{width:40px}
 section:not(.side) nav{flex-wrap:wrap;justify-content:center;gap:19px 0;padding:32px 5px 18px}
 section.top nav{padding-top:18px}
 section:not(.side) nav a{width:25%;gap:13px;font-size:clamp(10px,3vw,13px)}
 .key{width:clamp(44px,13.8vw,60px)}
 nav:before,nav:after,.top .controller:before,.top .controller:after{display:none}
 .top .stick,.top .face{scale:.6}
 .top .switch img{width:21px;height:21px}
 .top .controller{height:32px}
 .top .switch{height:26px}
 }
 @media(max-width:500px){
 .bottom .controller{height:49px;grid-template-columns:11% 32% 36% 11% 10%}
 .controller .studio,.controller .switch{font-size:clamp(10px,3.05vw,14px);gap:3px}
 .controller .studio img{width:4.5vw;height:21px}
 .bottom .switch{height:34px;margin-right:4px;padding:0 4px}
 .bottom .switch img{width:6vw;height:6vw}
 .controller .switch svg{width:13px}
 .top .switch{padding:0 3px;margin-right:3px}
 .bottom .stick,.bottom .face{scale:.75}
 }
 @media(max-width:365px){
 section:not(.side) .controller{grid-template-columns:11% 32% 45% 12%}
 .controller>i:nth-child(4){display:none}
 .side .controller>i:nth-child(4){display:grid}
 .top .controller .studio,.bottom .controller .studio{font-size:10px}
 }
 @media print{section{display:none}}
 @media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}

 `
 const arrow = '<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"><path d="m5 12 5-5 5 5"/></svg>'
 const logo = '<img alt="" src="'+src('small')+'">'
 root.innerHTML=`<style>${css}</style><section aria-label="Grindare Studio">
 <div class="dock"><div class="controller"><i aria-hidden="true"><b class="stick"></b></i>
 <a class="studio" target="_blank" rel="noopener" aria-label="Grindare Studio" title="Grindare Studio">${logo}<span>Grindare Studio</span></a>
 <button class="switch" type="button" aria-controls="products" aria-expanded="false"><img alt=""><span></span>${arrow}</button>
 <i aria-hidden="true"><span class="face"><b></b><b></b><b></b><b></b></span></i>
 <button class="hide" type="button" aria-label="Hide Grindare bar" title="Hide Grindare bar"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5h14m-13 11 6-6 6 6"/></svg></button>
 </div></div>
 <nav id="products" inert aria-label="Grindare products">${products.map(([name,url],i)=>`<a href="${url}" target="_blank" rel="noopener"><span class="key"><img alt="" src="${src('i'+i)}"></span>${name}</a>`).join('')}</nav>
 <button type="button" class="handle" aria-label="Show Grindare bar" title="Show Grindare bar"><span>${logo}${arrow}</span></button>
 </section>`
 const btn=get('.switch'), nav=get('nav'), panel=get('section'), dock=get('.dock'), handle=get('.handle')
 let position, hidden=false, open=false, lastSize=''
 try { hidden=localStorage.getItem('grindare-bar')==='hidden' } catch {}
 function measure() {
   const height=nav.offsetHeight
   panel.style.setProperty('--tray', height+'px')
   panel.style.setProperty('--panel-top',Math.max(6,Math.min(dock.offsetTop-height/2,host.clientHeight-height-14))+'px')
   const side=panel.classList.contains('side')
   const width=hidden ? (side?20:44) : side && open ? dock.offsetWidth+nav.offsetWidth-6 : Math.max(dock.offsetWidth,open?nav.offsetWidth:0)
   const total=hidden ? (side?44:20) : !open ? dock.offsetHeight : side ? Math.max(height,dock.offsetHeight) : dock.offsetHeight+height-(position==='bottom'?18:3)
   const detail={position,hidden,width,height:total}
   const size=JSON.stringify(detail)
   if (size!==lastSize) {
     lastSize=size
     host.dispatchEvent(new CustomEvent('grindare-resize',{bubbles:true,detail}))
   }
 }
 function render() {
   // data-layer: zwinięty pasek pod oknami gry, rozwinięty zawsze na wierzchu
   host.style.zIndex=!open&&option('layer')||'2147483646'
   panel.className=[position, /^(left|right)$/.test(position)?'side':'',open?'open':'',hidden?'folded':''].join(' ')
   btn.setAttribute('aria-expanded',String(open))
   nav.inert=!open
   handle.inert=!hidden
   dock.inert=hidden
   spacer.style.transition=motion.matches?'none':'height .22s ease'
   const reserve=position==='top'&&!hidden?dock.offsetHeight:0
   spacer.style.height=reserve+'px'
   document.documentElement.style.setProperty('--grindare-top',reserve+'px')
   measure()
 }
 function update() {
   // Strona szersza niż ekran telefonu (stała szerokość): pasek trzyma się widocznej części
   const view=document.documentElement.clientWidth
   host.style.right='0px'
   host.style.width='auto'
   if (mobile.matches && host.offsetWidth>view+1) { host.style.right='auto'; host.style.width=view+'px' }
   const mode=(mobile.matches && option('positionMobile')) || option('position')
   position=['top','left','right','bottom'].includes(mode)?mode:'top'
   const handleOffset=parseFloat((mobile.matches&&option('handleOffsetMobile'))||option('handleOffset'))
   panel.style.setProperty('--handle-offset',(Number.isFinite(handleOffset)?handleOffset:50)+'%')
   const offset=parseFloat(option('offset'))
   panel.style.setProperty('--offset',(Number.isFinite(offset)?Math.max(0,Math.min(100,offset)):50)+'%')
   get('.studio').href=option('home')||'https://grindarestudio.com/'
   const current=(option('current')||location.hostname).toLowerCase().trim().replace(/^(.*\.)?pulsewave(game\.com)?$/,'glassong') // the game's old name
   const i=Math.max(0,products.findIndex(([name,url])=>{
     const domain=new URL(url).hostname
     return domain===current||current.endsWith('.'+domain)||name.toLowerCase()===current
   }))
   const [name,,color]=products[i]
   get('.switch span').textContent=name
   get('.switch img').src=src('i'+i)
   btn.title=name+' · Grindare products'
   btn.setAttribute('aria-label',btn.title)
   panel.style.setProperty('--glow',color+'46')
   Array.from(nav.children).forEach((link,j)=>i===j?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current'))
   render()
 }
 function fold(value,event) {
   hidden=value
   open=false
   try { localStorage.setItem('grindare-bar',hidden?'hidden':'visible') } catch {}
   render()
   if (!event.detail) (hidden?handle:btn).focus({preventScroll:true})
 }
 function close() {
   open=false
   render()
 }
 btn.onclick=event=>{
   open=!open
   render()
   if (event.detail) btn.blur()
 }
 get('.hide').onclick=event=>fold(true,event)
 handle.onclick=event=>fold(false,event)
 function outside(event) {
   if (open&&!event.composedPath().includes(host)) close()
 }
 document.addEventListener('pointerdown',outside,true)
 document.addEventListener('click',outside,true)
 document.addEventListener('keydown',event=>{
   if (!open||event.key!=='Escape') return
   const focused=root.activeElement
   close()
   if (focused) btn.focus({preventScroll:true})
 })
 const observer=new MutationObserver(update)
 for (const target of [host,script]) observer.observe(target,{attributes:true,attributeFilter:['data-current','data-home','data-position','data-position-mobile','data-offset','data-handle-offset']})
 window.addEventListener('resize',update)
 mobile.addEventListener('change',update)
 motion.addEventListener('change',render)
 update()
 }
})()
