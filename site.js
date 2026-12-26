const $ = s => document.querySelector(s)
function el(tag, cls, text) {
  const node=document.createElement(tag)
  if(cls) node.className=cls
  if(text) node.textContent=text
  return node
}
function link(url,label){
  const a=el('a','primary',label+' ↗')
  a.href=url
  a.target='_blank'
  a.rel='noopener noreferrer'
  return a
}
document.title+=' — '+profile.brand
$('.brand span').textContent=profile.brand
$('.status').textContent=profile.status
$('footer span').textContent='© '+new Date().getFullYear()+' '+profile.brand

const art={
 nova:'<div class="nova-logo">✦ Nova</div>',
 pulse:'<div class="bars">'+Array.from({length:39},(_,i)=>'<i style="height:'+(8+Math.sin(i*Math.PI/38)*(50+34*Math.cos(i*.78)))+'%"></i>').join('')+'</div>',
 peak:'<svg viewBox="0 0 360 200"><circle cx="221" cy="80" r="44" fill="#fff5c9"/><path fill="#d87955" d="M0 70L65 108 112 74 132 83 165 61 235 116 280 73 306 88 360 54V200H0Z"/><path fill="#a14a4e" d="M0 46L49 74 66 66 139 126 186 107 220 132 305 71 360 103V200H0Z"/><path fill="#622d45" d="M0 96L55 120 102 110 175 153 240 129 263 134 360 80V200H0Z"/><path fill="#251931" d="M0 119L108 154 164 178 262 148 360 107V200H0Z"/></svg>'
}
function cover(p){
  const c=el('span','cover '+p.art)
  c.setAttribute('aria-hidden','true')
  if(p.image){
    const img=el('img')
    img.src=p.image
    img.alt=''
    c.append(img)
  }else c.innerHTML=art[p.art]||''
  return c
}
function tags(p){
  const row=el('span','tags')
  p.tags.forEach(t=>row.append(el('span','',t)))
  return row
}
if($('.hero')){
  $('.hello span').textContent='Привет, я '+profile.name
  $('h1').append(profile.title[0],el('br'),el('em','',profile.title[1]))
  $('.intro p').textContent=profile.intro
  $('.about p').replaceWith(...profile.about.map(text=>el('p','',text)))
  $('.modeling p').textContent=profile.modeling
  const signs=['TS','⚛','N','JS','Py','SQL']
  profile.skills.forEach((s,i)=>{
    const li=el('li')
    li.append(el('b','',signs[i]||'◇'),s)
    $('.skills').append(li)
  })
  const repeat=$('.skills').cloneNode(true)
  repeat.setAttribute('aria-hidden','true')
  $('.skills-strip').append(repeat)
}else if($('.cards')){
  const modal=$('dialog')
  $('.close').onclick=()=>modal.close()
  modal.onclick=e=>{if(e.target===modal)modal.close()}
  const cards=document.createDocumentFragment()
  for(const p of profile.projects){
    const btn=el(p.url?'a':'button','project')
    if(p.url){
      btn.href=p.url
      btn.target='_blank'
      btn.rel='noopener noreferrer'
      btn.title=p.text
    }
    const name=el('strong','',p.title)
    name.append(el('span','','↗'))
    btn.append(cover(p),name,el('span','type',p.type),tags(p))
    if(p.url) btn.append(el('span','visit','Открыть сайт ↗'))
    else btn.onclick=()=>{
      const title=el('h2','',p.title)
      title.id='project-title'
      const info=el('div','info')
      info.append(title,tags(p),el('p','',p.text))
      $('.content').replaceChildren(cover(p),info)
      modal.showModal()
    }
    cards.append(btn)
  }
  $('.cards').replaceChildren(cards)
}else if($('.channels')){
  const icons=['<path d="M2 11 22 3l-4 18-7-6-4 3 1-5 10-7-12 6Z" fill="currentColor"/>','<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>','<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>','<path d="M4 4h16q2 0 2 3v9q0 3-3 3H9l-6 3V7Q3 4 4 4Z M8 11h.5m6.5 0h.5"/>']
  let timer
  profile.contacts.forEach(({name,value,url},i)=>{
    const row=el('article')
    const icon=el('div','icon')
    icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">'+(icons[i]||icons[1])+'</svg>'
    const label=el('span','address',value)
    const details=el('div','details')
    details.append(el('h2','',name),label)
    const copy=el('button','copy')
    copy.setAttribute('aria-label','Скопировать '+name)
    copy.title=copy.getAttribute('aria-label')
    copy.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4Q15 2 13 2H5Q2 2 2 5V13Q2 16 6 16"/></svg>'
    copy.onclick=async()=>{
      const note=$('[role=status]')
      clearTimeout(timer)
      try{
        await navigator.clipboard.writeText(value)
        note.textContent=name+' — скопировано'
      }catch{
        const r=document.createRange()
        r.selectNodeContents(label)
        const sel=getSelection()
        sel.removeAllRanges()
        sel.addRange(r)
        note.textContent=document.execCommand('copy')?'Скопировано':'Скопируйте выделенный текст'
      }
      timer=setTimeout(()=>note.textContent='',3000)
    }
    row.append(icon,details)
    if(url)row.append(link(url,'Открыть'))
    row.append(copy)
    $('.channels').append(row)
  })
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const stage=$('.stage')
if(stage){
  const panel=$('.modeling')
  const cube=$('.cube')
  let startX=0, dragged=false
  stage.addEventListener('pointerdown',e=>{
    startX=e.clientX
    dragged=false
    stage.setPointerCapture(e.pointerId)
  })
  panel.addEventListener('pointermove',e=>{
    if(e.buttons && Math.abs(e.clientX-startX)>8) dragged=true
    if(reduced.matches)return
    const box=panel.getBoundingClientRect()
    const x=Math.max(0,Math.min(1,(e.clientX-box.left)/box.width))
    const y=Math.max(0,Math.min(1,(e.clientY-box.top)/box.height))
    panel.style.setProperty('--x',100*x+'%')
    panel.style.setProperty('--y',100*y+'%')
    cube.style.setProperty('--yaw',37+(x-.5)*250+'deg')
    cube.style.setProperty('--pitch',-25+(y-.3)*90+'deg')
  })
  panel.addEventListener('pointerleave',e=>{
    if(e.pointerType==='touch')return
    cube.style.removeProperty('--yaw')
    cube.style.removeProperty('--pitch')
    panel.style.removeProperty('--x')
    panel.style.removeProperty('--y')
  })
  stage.onclick=e=>{
    if(dragged && e.detail)return
    const open=stage.getAttribute('aria-pressed')!=='true'
    stage.setAttribute('aria-pressed',String(open))
    const label=open?'Собрать куб':'Разобрать куб'
    stage.setAttribute('aria-label',label)
    $('.hint').textContent=label
  }
}
if(!reduced.matches && 'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    let n=0
    for(const entry of entries){
      if(!entry.isIntersecting)continue
      entry.target.style.setProperty('--delay',Math.min(5,n++)*65+'ms')
      entry.target.classList.add('arrive')
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('.intro>*,.about>div,.project,article,.contact h1,#work h1').forEach(item=>observer.observe(item))
}
