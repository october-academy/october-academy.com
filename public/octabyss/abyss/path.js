// 옥토버가 지나는 길. 모든 자리는 화면이 아니라 페이지(문서) 좌표이고, 실제 요소에서 잰다.
// 스크롤은 "어디로 갈지"만 정한다. 어떻게 헤엄칠지는 diver.js가 속도에서 만든다.
const $=s=>document.querySelector(s)
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
export const mix=(a,b,n)=>a+(b-a)*n
// 구역에 닿기 얼마 전부터 제자리에 있을지. 화면 아래쪽에 자리한 구역은 늦게 잡아야 화면 밖에서 기다리지 않는다.
const EARLY={talk:.16,memory:.07,app:.14,photo:.15,floor:.1}
const HEAD=1.1952 // 첫 화면 그림 한 장이 담는 몸 단위. diver.mjs의 POSTER와 같다.
const EYE=.071 // 몸의 가운데는 늘 이만큼(몸 단위) 아래에 그려진다. diver.mjs의 EYE와 같다.
const BODY=.975,CROWN=.493 // 뿔 끝에서 발바닥까지, 몸의 가운데에서 뿔 끝까지.
// 사진 구도. 몸 전체가 사진 높이의 몇 배인지, 뿔 위 여백, 옆으로 비키는 정도. 들어올 때는 온몸이 들어가고, 포즈는 배 위까지만 찍힌다.
const WHOLE=[.8,.08,0],BUST=[1.45,.09,.06]
export function chart(){
  const top=scrollY,w=document.documentElement.clientWidth,vh=innerHeight
  const box=e=>{const b=(typeof e==='string'?$(e):e).getBoundingClientRect();return {x:b.left,y:b.top+top,w:b.width,h:b.height,cx:b.left+b.width/2,cy:b.top+top+b.height/2,r:b.right,b:b.bottom+top}}
  // 폰은 화면에 들어올 때 올라오며 커진다. 다 올라온 자리를 잰다.
  const settled=e=>{
    const b=box(e),c=getComputedStyle($(e)),[tx=0,ty=0]=c.translate==='none'?[]:c.translate.split(' ').map(parseFloat),k=c.scale==='none'?1:parseFloat(c.scale)
    const w=b.w/k,h=b.h/k,cx=b.cx-tx,cy=b.cy-ty
    return {x:cx-w/2,y:cy-h/2,w,h,cx,cy,r:cx+w/2,b:cy+h/2}
  }
  // mid: 세로로 든 태블릿. 글 옆에 남는 물이 좁아 길을 따로 잡는다.
  const small=w<=660,mid=!small&&w<960
  const pad=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0
  const host=box('.host'),sea=box('.sea'),shelf=box('.shelf'),glass=box('.porthole'),talk=box('#talk'),flight=box('#memory'),rays=box('.current'),
    call=settled('.p-call-ko-59'),chat=settled('.p-chat-ko-59'),app=box('#app'),photo=box('.portrait .window'),frame=box('.portrait'),about=box('#about'),
    open=box('.fathom'),sender=box('.sender'),phones=box('.phones'),months=box('.months'),script=box('.script'),account=box('.account'),notes=box('.display figcaption'),faq=box('.faq'),words=box('.lastword'),lamp=box('.l1'),last=box('.g3'),perch=box('.l3')
  const hostH=host.w*1008/960,U=hostH/HEAD
  const end=Math.max(1,document.documentElement.scrollHeight-vh)
  const read=e=>clamp(e.y-pad,0,end)
  // tall: 몸 높이(px)로 크기를 정한다. 선 몸은 .94 단위다.
  const tall=px=>px/(.94*U)
  // 폴라로이드가 기운 만큼 기운 축을 따라 놓는다.
  const card=$('.portrait .window'),tilt=(parseFloat(getComputedStyle($('.portrait')).rotate)||0)*Math.PI/180
  const framed=([tall,top,aside])=>{
    const size=card.offsetHeight*tall/(BODY*U),down=card.offsetHeight*(top-.5)+CROWN*size*U,across=card.offsetWidth*aside
    return {x:photo.cx+across*Math.cos(tilt)-down*Math.sin(tilt),y:photo.cy+across*Math.sin(tilt)+down*Math.cos(tilt)-EYE*U,size}
  }
  const stations=[
    {name:'home',s:0,x:host.cx,y:host.y+hostH/2,size:1},
    {name:'talk',s:read(talk),x:glass.cx,y:glass.cy-glass.h*.02,size:tall(glass.h*.7)},
    small
      ?{name:'memory',s:read(flight),x:mix(months.r,w,.54),y:months.cy-26,size:tall(104)}
      :{name:'memory',s:read(flight),x:rays.x+rays.w*.8,y:flight.b-flight.h*.215,size:.48},
    small
      ?{name:'app',s:read(app),x:chat.cx+chat.w*.06,y:chat.y-24,size:tall(150)}
      :{name:'app',s:read(app),x:chat.cx+chat.w*.06,y:chat.y-chat.w*.12,size:tall(chat.w*1.1)},
    {name:'photo',s:read(about),...framed(WHOLE)},
    {name:'floor',s:end,x:sender.cx,y:sender.y+sender.w*1008/960/2,size:sender.w*1008/960/HEAD/U}
  ]
  const by=Object.fromEntries(stations.map(p=>[p.name,p]))
  // 구역 사이의 물길. f는 그 구간에서 어디쯤인지. 자리는 모두 글이 없는 물에서 고른다.
  // 넓은 화면은 글 묶음 사이의 빈 띠를 가로지른다. 좁은 화면은 글 줄의 오른쪽 끝을 재서 그 옆 물을 따라 내려가고, 옆이 꽉 찬 곳에서만 화면 밖으로 비킨다.
  const swimSize=small?tall(w<350?104:122):.58,off=w+50
  const rows=[]
  if(small){
    const wall=(b,top)=>{if(b.width>2)rows.push({t:b.top+top,b:b.bottom+top,r:b.right})}
    const walk=document.createTreeWalker($('main'),NodeFilter.SHOW_TEXT),range=document.createRange()
    while(walk.nextNode()){
      const e=walk.currentNode.parentElement
      if(!walk.currentNode.data.trim()||e.closest('.sr,script,style,.portrait,.deep,[hidden],.sea')||e.closest('details:not([open])')&&!e.closest('summary'))continue
      range.selectNodeContents(walk.currentNode)
      for(const b of range.getClientRects())wall(b,top)
    }
    for(const e of document.querySelectorAll('.porthole,.exchange,.farewell .primary,main button:not(.host,.sender)'))wall(e.getBoundingClientRect(),top)
  }
  // 이 높이에서 글에 닿지 않는 가장 왼쪽. 미리 비스듬히 비켜서 글 앞에서 꺾지 않는다. 반 넘게 가려질 자리면 아예 비킨다.
  const girth=U*swimSize*.29+12,length=U*swimSize*.44+6
  const lane=(y,like)=>rows.reduce((x,q)=>{
    const need=q.r+girth,gap=Math.max(0,q.t-length-y,y-q.b-length)
    return Math.max(x,(need>w-girth*.2?off:need)-gap*1.15)
  },like)
  // 화면에서 늘 같은 빠르기로 흐르도록 높이에 비례해 점을 놓는다. bends는 글이 없는 곳에서 크게 휘는 자리다.
  const glide=(a,b,bends=[],grow=()=>swimSize)=>{
    const n=Math.max(3,Math.round((b.y-a.y)/90)),list=[]
    for(let i=1;i<n;i++){
      const y=mix(a.y,b.y,i/n)
      let like=w*.78
      for(const [cy,reach,x] of bends){const k=clamp(1-Math.abs(y-cy)/reach);like=mix(like,x,k*k*(3-2*k))}
      list.push([i/n,lane(y,like),y,grow(y)])
    }
    return list
  }
  const between=(a,b,n=.5)=>mix(a.b,b.y,n)
  const via={
    talk:[[.13,by.home.x-U*(small?.1:.3),by.home.y-U*.1,.9],[.5,mix(by.home.x,by.talk.x,small?.5:mid?.85:.68),sea.b-U*.1,small?.5:.66]],
    memory:small?glide(by.talk,by.memory)
      :mid?[[.34,by.talk.x,script.b-U*.06,by.talk.size],[.6,w*.52,between(script,account,.55),by.talk.size],[.84,w*.9,flight.y+flight.h*.2,.46]]
      :[[.2,by.talk.x+U*.2,glass.b+U*.16,.6],[.46,w*.6,between(script,account),.56],[.74,Math.min(w*.88,w-U*.3),flight.y+flight.h*.2,.52]],
    app:small?glide(by.memory,by.app,[[app.y-20,260,w*.4]])
      :[[.5,mix(by.memory.x,by.app.x,.5),mix(by.memory.y,by.app.y,.52),.54]],
    photo:small?glide(by.app,by.photo,[[photo.y,260,photo.cx]])
      :mid?[[.24,w+U*by.app.size*.32,chat.cy,by.app.size],[.48,w+U*by.app.size*.32,notes.b+U*by.app.size*.4,by.app.size],[.7,w*.56,Math.max(between(notes,faq,.28),notes.b+U*by.app.size*.56),by.app.size*.9],[.86,photo.r-U*.05,photo.y-U*by.app.size*.5,by.app.size*.9]]
      :[[.2,chat.r-U*.02,chat.b-chat.h*.24,.52],[.4,Math.min(notes.r+U*.27,w-U*.05),notes.b+U*.02,w<1200?.44:.54],[.64,w*.58,between(notes,faq,.45),.56],[.84,photo.r-U*.12,photo.y-U*.34,.55]],
    floor:small?glide(by.photo,by.floor,[[open.y+open.h*.42,open.h*.62,w*.3]],y=>mix(swimSize,by.floor.size,clamp((y-words.b)/Math.max(60,by.floor.y-words.b))*.8))
      :[[.2,by.photo.x,photo.b+U*.34,.54],[.46,w*.34,open.y+open.h*.24,.6],[.74,by.floor.x-U*.3,by.floor.y-U*1.02,.74]]
  }
  const keys=[],spans=[]
  stations.forEach((p,i)=>{
    const before=stations[i-1],after=stations[i+1]
    const lead=before?p.s-before.s:0,next=after?after.s-p.s:0
    let from=before?p.s-lead*EARLY[p.name]:-1e4
    // 사진은 틀이 화면에 다 들어왔을 때 이미 포즈 중이어야 한다. 길이 너무 급해지지 않는 데까지만 당긴다.
    if(p.name==='photo')from=clamp(frame.b-vh,mix(keys.at(-1).s,from,.65),from)
    const to=after?p.s+(i?next*.2:vh*.045):1e7
    if(before){
      const start=keys.at(-1).s
      for(const [f,x,y,size] of via[p.name])keys.push({s:mix(start,from,f),x,y,size})
    }
    keys.push({s:from,x:p.x,y:p.y,size:p.size,hold:1},{s:to,x:p.x,y:p.y,size:p.size,hold:1})
    spans.push({name:p.name,from,to})
  })
  // 단조 3차 보간. 머무는 자리에서는 기울기가 0이라 떨림 없이 그 자리에 붙는다.
  const slope=axis=>keys.map((k,i)=>{
    if(k.hold||!i||i===keys.length-1)return 0
    const a=keys[i-1],b=keys[i+1],l=(k[axis]-a[axis])/Math.max(1,k.s-a.s),r=(b[axis]-k[axis])/Math.max(1,b.s-k.s)
    return axis==='size'&&l*r<=0?0:(l*(b.s-k.s)+r*(k.s-a.s))/Math.max(1,b.s-a.s)
  })
  const m={x:slope('x'),y:slope('y'),size:slope('size')}
  const at=s=>{
    let i=0
    while(i<keys.length-2&&s>keys[i+1].s)i++
    const a=keys[i],b=keys[i+1],h=Math.max(1,b.s-a.s),t=clamp((s-a.s)/h),t2=t*t,t3=t2*t,out={}
    for(const k of ['x','y','size'])out[k]=(2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*h*m[k][i]+(3*t2-2*t3)*b[k]+(t3-t2)*h*m[k][i+1]
    const here=spans.find(p=>s>=p.from&&s<=p.to)
    out.station=here?.name||''
    return out
  }
  const {from,to}=spans.find(p=>p.name==='photo')
  // 사진이 거의 다 보이거나 길이 사진 안을 지나는 동안 멈추면, 마저 들어가 포즈를 잡는다. 사진 안에 전신으로 떠 있지 않는다.
  const crossing=s=>{const p=at(s);return Math.abs(p.x-photo.cx)<photo.w*.5&&Math.abs(p.y-photo.cy)<photo.h*.7}
  let see=from,left=to
  while(crossing(see-8)&&see>0)see-=8
  while(left<end&&crossing(left+8))left+=8
  see=Math.max(Math.min(see,photo.b-photo.h*.3-vh),mix(spans.find(p=>p.name==='app').to,from,.12))
  return {at,U,w,vh,end,small,tilt,bust:framed(BUST),crown:CROWN*framed(BUST).size-EYE,pose:{see,from,to,left},card:{w:card.offsetWidth,h:card.offsetHeight},keys,by,sea,glass,photo,frame,lamp,last,perch,stations,quiet:[notes,box('.turn-label')].filter(b=>b.w),ledge:shelf.y+shelf.h*.55}
}
