// A milled S, an amber diffuser and a graphite backing plate.
(()=>{
const button=document.querySelector('.art')
const canvas=button.querySelector('canvas')
const ctx=canvas.getContext('2d')
const quiet=matchMedia('(prefers-reduced-motion: reduce)')
const {cos,sin,PI}=Math
const outline=[[-88,-147],[116,-147],[116,-112],[79,-75],[-49,-75],[-49,-38],[74,-38],[116,4],[116,95],[64,147],[-116,147],[-116,110],[-79,73],[46,73],[46,36],[-73,36],[-116,-7],[-116,-119]].map(([x,y])=>[x-.17*y,y])

// Offset adjoining edges to form a constant width machined bevel.
function bevel(points,d){
  const normals=points.map(([x,y],i)=>{
    const [a,b]=points[(i+1)%points.length],len=Math.hypot(a-x,b-y)
    return [(y-b)/len,(a-x)/len]
  })
  return points.map(([x,y],i)=>{
    const [a,b]=normals[i],[c,f]=normals[(i+points.length-1)%points.length]
    const scale=d/(1+a*c+b*f)
    return [x+scale*(a+c),y+scale*(b+f)]
  })
}
const inset=bevel(outline,5)
const texture=document.createElement('canvas')
texture.width=texture.height=512
const tc=texture.getContext('2d')
for(let i=0;i<18000;i++){
  tc.fillStyle=Math.random()>.5?'#ffffff0d':'#00000022'
  tc.fillRect(Math.random()*512,Math.random()*512,Math.random()*14,.7)
}
const grain=ctx.createPattern(texture,'repeat')
function paint(points,fill,stroke=fill){
  ctx.beginPath()
  points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
  ctx.closePath()
  ctx.fillStyle=fill
  ctx.fill()
  ctx.strokeStyle=stroke
  ctx.lineWidth=.65
  ctx.stroke()
}
function gradient(x,y,u,v,colors){
  const g=ctx.createLinearGradient(x,y,u,v)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
  return g
}
let x=0,y=0,gap=0,tx=0,ty=0,open=false,frame=0,last=0
function draw(){
  ctx.setTransform(2,0,0,2,500,440)
  ctx.clearRect(-250,-220,500,440)
  ctx.lineJoin='round'
  for(let i=0;i<120;i++){
    const a=PI*i/60+.12*x
    const major=i%10===0
    ctx.strokeStyle=major?'#ff9b4e99':'#ffb07542'
    ctx.lineWidth=major?1.5:1
    ctx.beginPath()
    ctx.moveTo(196*cos(a),196*sin(a))
    const r=major?184:192
    ctx.lineTo(r*cos(a),r*sin(a))
    ctx.stroke()
  }
  const yaw=.38+x*.48+gap*.39,pitch=-.24-y*.4,roll=-.09+x*.06
  function project([a,b],z){
    const u=a*cos(yaw)+z*sin(yaw),w=z*cos(yaw)-a*sin(yaw)
    const v=b*cos(pitch)-w*sin(pitch)
    const k=(.99-gap*.16-.09*Math.abs(y))*1100/(1100-w*cos(pitch)-b*sin(pitch))
    return [(u*cos(roll)-v*sin(roll))*k,(u*sin(roll)+v*cos(roll))*k]
  }
  function plate(z,depth,kind){
    const light=kind==='light'
    const front=outline.map(p=>project(p,z))
    const back=outline.map(p=>project(p,z-depth))
    const top=inset.map(p=>project(p,z+4))
    const metal=gradient(-155+x*115,-150+y*80,110+x*115,154+y*80,
      kind==='front'?['#85817a','#373635','#121212','#42403f','#242321','#090909','#5c4636']:['#514a44','#0b0b0b','#423122'])
    const amber=gradient(-120,-150,110,150,['#ff5200','#ffbe3d','#ff5e00','#ff9d20','#ff4700'])
    ctx.save()
    ctx.shadowColor=light?'#ff6200':'#000c'
    ctx.shadowBlur=light?34:24
    ctx.shadowOffsetY=light?0:14
    paint(back,light?amber:'#100b07')
    ctx.restore()
    for(let i=0;i<front.length;i++){
      const j=(i+1)%front.length
      const [a,b]=front[i],[c,d]=front[j]
      const f=(c-a)/Math.hypot(c-a,d-b)
      const value=Math.round(36-25*f+12*sin(i*7+x))
      const face=light?gradient(...back[i],...front[i],['#ff4a00','#ffd463','#ff7600']):'rgb('+value+','+Math.round(value*.84)+','+Math.round(value*.72)+')'
      paint([front[i],front[j],back[j],back[i]],face)
    }
    paint(front,light?amber:metal)
    for(let i=0;i<front.length;i++){
      const j=(i+1)%front.length
      const [a,b]=front[i],[c,d]=front[j]
      const bright=Math.round(110+82*cos(Math.atan2(d-b,c-a)+.6-x))
      const edge=light?'#ffce57':gradient(a,b,c,d,['#ff8b38','rgb('+bright+','+bright+','+bright+')','#332820','#ffcc92'])
      paint([front[i],front[j],top[j],top[i]],edge)
    }
    paint(top,light?amber:metal,light?'#ffe899':'#130e0b')
    if(!light)paint(top,grain)
  }
  plate(-15-gap*100,18,'back')
  plate(5,17,'light')
  plate(31+gap*100,22,'front')
}
function tick(time){
  const speed=quiet.matches?1:1-Math.exp(-Math.min(50,time-last)/105)
  last=time
  x+=(tx-x)*speed
  y+=(ty-y)*speed
  gap+=(Number(open)-gap)*speed
  draw()
  frame=Math.max(Math.abs(x-tx),Math.abs(y-ty),Math.abs(gap-Number(open)))>.001?requestAnimationFrame(tick):0
}
function animate(){
  if(!frame)frame=requestAnimationFrame(tick)
}
let start=0,drag=false
button.onpointerdown=e=>{
  start=e.clientX
  drag=false
  button.setPointerCapture(e.pointerId)
}
button.onpointermove=e=>{
  if(e.buttons && Math.abs(e.clientX-start)>7)drag=true
  if(quiet.matches)return
  const r=canvas.getBoundingClientRect()
  const clamp=n=>Math.max(-1,Math.min(1,n))
  tx=clamp(2*(e.clientX-r.left)/r.width-1)
  ty=clamp(2*(e.clientY-r.top)/r.height-1)
  animate()
}
button.onpointerleave=e=>{
  if(e.pointerType==='touch')return
  tx=ty=0
  animate()
}
button.onclick=e=>{
  if(drag && e.detail)return
  open=!open
  const label=open?'Соединить слои':'Раздвинуть слои'
  button.setAttribute('aria-pressed',String(open))
  button.setAttribute('aria-label',label+' монограммы S')
  button.querySelector('span').textContent=label
  animate()
}
draw()
})()

