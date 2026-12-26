// 한 마리가 첫 화면에서 바닥글까지 간다. 스크롤이 갈 곳을 정하면 물이 나머지를 정한다:
// 늘 정해 둔 길 위에서만 늦게 따라붙고, 빠르면 엎드려 젓고, 멈추면 몸을 세워 선헤엄을 치고, 거꾸로 올리면 위로 돌아 헤엄친다.
import {chart,clamp,mix} from './path.js'
const $=s=>document.querySelector(s)
const D=Math.PI/180
const smooth=(x,a,b)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
const toward=(dt,rate)=>1-Math.exp(-dt*rate)
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
// 몸을 yaw만큼 돌리고 pitch만큼 숙였을 때 머리가 화면에서 가리키는 쪽.
const nose=(yaw,pitch)=>Math.atan2(Math.cos(pitch),Math.sin(pitch)*Math.sin(yaw))
// 구역마다 머무는 자세.
const REST={
  home:{yaw:0,pitch:0,roll:0,spin:0,drive:0,face:.5,crane:.35},
  talk:{yaw:.2,pitch:.17,roll:.02,spin:0,drive:.7,face:.4,crane:.5},
  memory:{yaw:-.92,pitch:.98,roll:-.05,heading:148*D,drive:1,face:.62,crane:.62},
  app:{yaw:-.3,pitch:.22,roll:0,spin:.3,drive:.72,face:.7,crane:.5},
  // 공개판 사진(side.webp)을 찍은 각도 그대로. spin은 폴라로이드가 기운 만큼이라 잴 때 넣는다.
  photo:{yaw:-1.24,pitch:0,roll:0,spin:0,drive:0,face:0,crane:.35},
  floor:{yaw:-.12,pitch:0,roll:0,spin:0,drive:0,face:.6,crane:.35},
  '':{yaw:.3,pitch:.36,roll:.05,spin:0,drive:1,face:.55,crane:.55}
}
// 깊이에 따른 물빛. 옥토버 몸에 곱해진다.
const WATER=[[0,1,1,1],[.17,.9,.99,1.03],[.33,.72,.83,1.05],[.5,.66,.76,.9],[.7,.56,.66,.82],[.86,.42,.52,.7],[1,.56,.7,.82]]
// 이만큼(초) 가만히 두면 존다. 첫 화면 글을 읽는 시간보다는 길다.
const DOZE=+(new URLSearchParams(location.search).get('doze')||14)
// 콧방울이 붙는 자리. 키를 1로 본 거리.
const NOSE=[-.008,-.03]
export function openDiver({modules,light}){
  const root=document.documentElement,deep=$('.deep'),canvas=$('#diver'),guide=$('.guide'),halo=$('.halo'),contact=$('.contact'),print=$('.print'),snore=$('.snore')
  let actor,map,dirty=true,ready=false,failed=false,station='',landed=false,close=0
  const P={x:0,y:0,vx:0,vy:0,size:1},talk=$('#talk'),G={x:0,y:0,vx:0,vy:0,w:100,face:-1}
  const pose={yaw:0,pitch:0,roll:0,spin:0,drive:0,face:.5,crane:.35}
  let q=scrollY,qv=0,fresh=true,squash=0,squashV=0,leapt=false,clipped='none'
  let side=1,go=0,wave=0,chin=0,smile=0,waveUntil=0,chinUntil=0,smileUntil=0,tip=0,t=0,on=false,glow=0,pace=0,lastS=scrollY,level=0,adrift=false
  let idle=0,dozing=false,purring=false,popped=9,posed=0
  let pointer=null,glance={x:0,y:0,on:0,until:0}
  const listeners=new Set()
  const seat=()=>{q=clamp(scrollY,0,map.end);qv=0;const p=map.at(q);Object.assign(P,{x:p.x,y:p.y,vx:0,vy:0,size:p.size});if(q<map.pose.from||q>map.pose.to){close=0;station=''}const g=guideHome();G.x=g.x;G.y=g.y;G.vx=G.vy=0}
  // 등불이 꺼지는 이야기에서는 편지와 물고기를 비켜 방울 위에서 기다린다.
  const berth=()=>talk.dataset.story==='listen'?map.lamp:map.perch
  const guideHome=()=>{const slot=q<=map.by.talk.s?berth():q>=map.end-2?map.last:0;return slot?{x:slot.cx,y:slot.cy}:{x:P.x-map.U*P.size*.5,y:P.y-map.U*P.size*.6}}
  const measure=()=>{
    const old=map
    map=chart();dirty=false;posed=0
    const side=Math.round(map.U*modules.SPAN)
    canvas.style.width=canvas.style.height=side+'px'
    canvas.style.margin=(-side/2)+'px 0 0 '+(-side/2)+'px'
    map.side=side
    // 낮고 넓은 화면에서는 다가선 몸이 캔버스보다 커서 뿔이 잘린다. 그만큼 내려 그리고 캔버스를 올린다.
    map.sink=Math.max(0,map.crown+.06-modules.SPAN/2)
    // 사진의 바탕. 옥토버 뒤, 흰 테두리 뒤에 놓인다.
    const pane=$('.portrait .window'),tilt=map.tilt/D
    REST.photo.spin=-map.tilt
    print.style.width=pane.offsetWidth+20+'px';print.style.height=pane.offsetHeight+20+'px'
    print.style.transform='translate3d('+map.photo.cx+'px,'+map.photo.cy+'px,0) translate(-50%,-50%) rotate('+tilt+'deg)'
    fresh=true
    if(!old||Math.abs(old.U-map.U)>1||Math.abs(old.w-map.w)>1)seat()
  }
  const emit=(type,detail)=>{for(const f of listeners)f(type,detail)}
  function step(dt){
    t+=dt
    if(dirty)measure()
    const {U,vh}=map,s=clamp(scrollY,0,map.end)
    // 스크롤이 가는 쪽을 조금 내다보고 앞장선다. 뒤에서 끌려오지 않는다.
    const rush=clamp((s-lastS)/dt,-2600,2600);lastS=s
    pace+=(rush-pace)*toward(dt,Math.abs(rush)>Math.abs(pace)?9:4)
    // 사진이 제자리에 보이는 동안에는 내다보지 않는다. 조금 굴렸다고 포즈를 풀지 않는다.
    const {pose:held}=map,inPose=s>=held.from&&s<=held.to
    // 사진에 조금 못 미치거나 조금 지나쳐 멈춰도 사진 안에 있는다. 그쪽으로 계속 굴릴 때만 놓아준다.
    const early=s>=held.see&&s<held.from&&pace>-40,late=s>held.to&&s<=held.left&&pace<40
    const aim=clamp(s+clamp(pace*.3,-vh*.42,vh*.42),inPose||early?held.from+4:0,inPose||late?held.to-4:map.end),goal=map.at(aim)
    // --- 어디에
    // 늦어지는 것은 화면 위의 자리가 아니라 길의 진행이다. 그래서 늦어도 늘 길 위에 있고 글을 가로지르지 않는다.
    // 멀리 건너뛰면 중간 구역을 생략하고 도착할 곳의 바로 앞, 화면 밖에서부터 헤엄쳐 들어온다.
    const gap=aim-q,reach=vh*1.15
    if(Math.abs(gap)>reach){q=aim-Math.sign(gap)*reach;qv=clamp(qv,-vh*2,vh*2);fresh=true;close=0}
    const w0=6.4,inside0=q>=held.from&&q<=held.to
    qv+=(w0*w0*(aim-q)-2*w0*qv)*dt
    q=clamp(q+qv*dt,0,map.end)
    // 카메라에서 물러나 작아진 다음에 사진을 떠난다.
    if(close>.12&&inside0&&(q<held.from||q>held.to)){q=clamp(q,held.from,held.to);qv=clamp(qv,-Math.abs(pace),Math.abs(pace))}
    const here=map.at(q),before={x:P.x,y:P.y}
    // 젓는 순간 나아가고 미끄러질 때 느려진다.
    const speed=Math.hypot(P.vx,P.vy),surge=speed>1?U*.016*go*Math.sin((actor?.phase||0)+.7)/speed:0
    P.x=here.x+P.vx*surge;P.y=here.y+P.vy*surge;P.size=here.size
    if(!fresh){const n=toward(dt,16);P.vx+=((P.x-before.x)/dt-P.vx)*n;P.vy+=((P.y-before.y)/dt-P.vy)*n}
    fresh=false
    // --- 어떤 몸짓으로
    const vx=P.vx/U,vy=-P.vy/U,v=Math.hypot(vx,vy)
    const post=map.by[here.station||goal.station]
    const near=post?Math.hypot(post.x-P.x,post.y-P.y)/U:9
    const settled=here.station&&v<.55
    // 속도만 보면 떠나는 첫 순간과 천천히 내릴 때 선 채로 미끄러진다. 곧 갈 거리를 함께 보고 먼저 눕는다.
    const gx=(goal.x-P.x)/U,gy=-(goal.y-P.y)/U,far=here.station&&here.station!=='home'?Math.hypot(gx,gy):0
    // 내려가다 사진이나 바닥이 가까워지면 닿기 전에 미리 몸을 세운다.
    const away=name=>Math.hypot(map.by[name].x-P.x,map.by[name].y-P.y)/U
    const bed=aim<q-2?0:1-smooth(away('floor'),.5,1.2),pane=goal.station==='photo'?1-smooth(away('photo'),.25,.9):0
    const settle=Math.max(bed,pane)
    const want=Math.max(here.station?smooth(v,.22,.95):smooth(v,.03,.2),smooth(far,.08,.45))*(post?.name==='home'?smooth(near,.1,.5):1)*(1-settle)
    go+=(want-go)*toward(dt,want>go?6.5:mix(3.2,12,settle))
    // 어느 쪽을 볼지는 지금 속도가 아니라 곧 갈 쪽으로 정한다. 짧게 비켜 가는 동안 몸을 뒤집지 않는다.
    const drift=(map.at(clamp(q+Math.sign(qv)*vh*.24,0,map.end)).x-P.x)/U
    if((v>.2||far>.1)&&Math.abs(drift)>.14)side=drift>0?1:-1
    const rest=REST[settle>0?(pane>bed?'photo':'floor'):near<.35?post.name:'']||REST['']
    const swim={yaw:side*50*D,pitch:1.08,roll:.06*side,drive:1,face:.68,crane:.62}
    const heading=far>.08?Math.atan2(vy+gy*4,vx+gx*4):Math.atan2(vy,vx)
    // 아래로는 너무 곤두박질치지 않고, 위로는 곧게 선다. 얼굴이 늘 보인다.
    const lean=side>0?clamp(wrap(heading),-68*D,82*D):Math.PI-clamp(wrap(Math.PI-heading),-68*D,82*D)
    swim.spin=wrap(lean-nose(swim.yaw,swim.pitch))
    const calm=rest.heading===undefined?rest.spin:wrap(rest.heading-nose(rest.yaw,rest.pitch))
    const target={}
    for(const k of ['yaw','pitch','roll','drive','face','crane'])target[k]=mix(rest[k]*(rest===REST['']&&k==='yaw'?side:1),swim[k],go)
    // 사진에는 닿을 때까지 저어서 들어가고, 자리에 닿은 뒤에 팔을 내린다.
    if(rest===REST.photo)target.drive=Math.max(target.drive,.8*smooth(near,.05,.3))
    target.spin=mix(calm,swim.spin,go)
    const turn=toward(dt,mix(5.6,10,settle))
    for(const k of ['yaw','pitch','roll','face','crane'])pose[k]+=(target[k]-pose[k])*turn
    pose.spin+=(target.spin-pose.spin)*toward(dt,mix(5,10,settle))
    pose.drive=target.drive
    // 물에 떠 있는 동안의 느린 흔들림. 서 있을 때는 없다.
    const afloat=target.drive>.05?1:0
    // 사진 안에 다 들어와 몸을 세우면 카메라 앞으로 다가가 배 위까지만 찍히고, 다가간 다음에 멈춘다.
    const face=goal.station==='photo'&&(away('photo')*U<map.card.h*.14&&go<.3||close>.3)
    close+=((face?1:0)-close)*toward(dt,face?8:14)
    const zoom=smooth(close,0,.94),posing=station==='photo'&&go<.06&&zoom===1?1:0
    tip+=(afloat-tip)*toward(dt,3)
    const bob=Math.sin(t*1.55)*.012*tip*(1-go),sway=Math.sin(t*.93+1)*.022*tip*(1-go)
    // --- 구역에 들어섰을 때 한 번씩
    if(settled&&station!==here.station){if(station)emit('leave',station);station=here.station;emit('arrive',station);greetAt(station)}
    if(station&&!here.station&&Math.hypot(map.by[station].x-P.x,map.by[station].y-P.y)>U*.3){emit('leave',station);station=''}
    // 뛰기 전에 한 번 눌리고, 내려서면 한 번 눌렸다 펴진다. 발은 그 자리에 있다.
    if(here.station!=='home')leapt=true;else if(s<4)leapt=false
    if(!leapt&&here.station==='home'&&pace>40){leapt=true;squashV=1.15}
    squashV+=(-190*squash-17*squashV)*dt;squash+=squashV*dt
    const down=station==='floor'
    if(down&&!landed&&near<.05&&Math.abs(pose.spin)<.2&&pose.pitch<.25){landed=true;squashV=1.5;emit('landed',{x:P.x,y:map.by.floor.y+U*map.by.floor.size*.475,w:U*map.by.floor.size})}
    if(landed&&here.station!=='floor'){landed=false;emit('lifted')}
    // 다른 구역에서 하던 몸짓을 사진까지 가져오지 않는다.
    const free=pane<.5
    wave=free&&t<waveUntil?1.25:0
    chin=free&&t<chinUntil?1:0
    smile=free&&t<smileUntil?4:0
    // --- 빛
    const depth=clamp(P.y/(map.by.floor.y||1))
    let i=0;while(i<WATER.length-2&&depth>WATER[i+1][0])i++
    const a=WATER[i],b=WATER[i+1],n=clamp((depth-a[0])/(b[0]-a[0]))
    glow+=((landed?1:0)-glow)*toward(dt,1.6)
    // 사진 칸 안에서는 사진 한 장만큼 밝다.
    const photo=map.by.photo,inside=1-smooth(Math.hypot(P.x-photo.x,P.y-photo.y)/U,.12,.55)
    const sea=[1,2,3].map(k=>mix(mix(mix(a[k],b[k],n),[0,.98,1.03,1][k],glow*.75),[0,.94,.99,1.01][k],inside))
    const lampOn=smooth(depth,.2,.42)
    const lx=(G.x-P.x)/U,ly=-(G.y-P.y)/U
    // 폰 앞에서는 등불 대신 화면 빛이 얼굴에 닿는다. 거리로 섞어 깜빡이지 않는다.
    const phone=1-smooth(away('app'),.2,.9)
    const lamp=[lx,ly,.55,.6*lampOn*(1-.5*glow)*(1-inside)].map((x,i)=>mix(x,[1,.12,.35,.62][i],phone)),lampColor=[1,.74,.42].map((x,i)=>mix(x,[1,.7,.72][i],phone))
    // --- 졸기. 바위와 바닥에서 한동안 아무 일이 없으면 존다. 무엇이든 움직이면 화들짝 깬다.
    if(Math.abs(rush)>30||go>.05||t<waveUntil||(actor?.joy||0)>.05)idle=t
    const doze=(station==='home'||station==='floor'&&landed)&&t-idle>DOZE
    if(doze!==dozing){
      dozing=doze
      if(!doze){if((actor?.nap||0)>.8)popped=0;if((actor?.nap||0)>.4){actor.startle();squashV=Math.max(squashV,.7);emit('woke',nostril())}}
    }
    const joy=actor?.joy||0
    if(joy>.7&&!purring){purring=true;emit('petted',{x:P.x,y:P.y-U*P.size*.2})}else if(joy<.2)purring=false
    // --- 시선
    watch(dt)
    if(actor){
      actor.look(glance.x*glance.on,glance.y*glance.on,1)
      const live=onScreen(s,vh)
      // 사진인 척 완전히 멎은 다음에는 같은 그림을 다시 그리지 않는다.
      posed=posing&&live?posed+dt:0
      if(live&&posed<2.4){
        const x=P.x+(map.bust.x-map.by.photo.x)*zoom,y=P.y+(map.bust.y-map.by.photo.y-map.sink*map.U)*zoom
        actor.frame(dt,{...pose,size:mix(P.size,map.bust.size,zoom),x:sway*.4,y:bob-map.sink*zoom,roll:pose.roll+sway,pace:1+1.15*go*clamp(v/2,.25,1),still:posing,sleep:dozing?1:0,handy:station&&station!=='photo'&&close<.05?1-smooth(go,.05,.3):0,vx:vx,vy:vy,chin:chin*(1-go),wave:wave*(1-go),smile:smile+1.2*go,sea,lamp,lampColor,glint:mix(.95,1.25,lampOn)})
        canvas.style.transform='translate3d('+x.toFixed(2)+'px,'+(y+squash*U*P.size*.475).toFixed(2)+'px,0)'+(Math.abs(squash)>.001?' scale('+(1+squash*.45).toFixed(4)+','+(1-squash).toFixed(4)+')':'')
        // 다가선 몸은 사진 틀에서 잘린다. 자르는 선은 흰 테두리 뒤에 숨고, 다가오는 동안 바깥에서 좁혀 온다.
        const far=(1-zoom)**8*U*.4+10,hw=map.card.w/2+far,hh=map.card.h/2+far,c=Math.cos(map.tilt),n=Math.sin(map.tilt),ox=map.photo.cx-x+map.side/2,oy=map.photo.cy-y+map.side/2
        const clip=close>.12?'polygon('+[[-hw,-hh],[hw,-hh],[hw,hh],[-hw,hh]].map(([a,b])=>(ox+a*c-b*n).toFixed(1)+'px '+(oy+a*n+b*c).toFixed(1)+'px').join(',')+')':'none'
        if(clip!==clipped)canvas.style.clipPath=clipped=clip
      }
      canvas.style.visibility=live?'':'hidden'
    }
    // 콧방울. 숨을 따라 부풀었다 줄고, 깨면 터진다.
    popped+=dt
    // 손을 얹은 채 멈추면 눌린 털을 놓아준다.
    if(grip&&t-stroked>.7)release()
    const deepNap=smooth(actor?.nap||0,.7,.95),n0=nostril(),puffed=popped<.16?1.15+popped*4:.55+.55*(.5+.5*Math.sin(t*1.7-1.2))
    snore.style.opacity=(popped<.16?1-popped/.16:dozing?deepNap:0).toFixed(3)
    snore.style.width=snore.style.height=(U*P.size*.14).toFixed(1)+'px'
    snore.style.transform='translate3d('+n0.x.toFixed(1)+'px,'+n0.y.toFixed(1)+'px,0) scale('+(puffed*(popped<.16?1:Math.max(.2,deepNap))).toFixed(3)+')'
    // --- 등불 물고기. 대화 구역의 다섯 중 한 마리가 따라나서 끝까지 함께 가고, 바닥에서 기다리던 넷과 다시 다섯이 된다.
    // 헤엄칠 때는 가는 쪽 앞에서 길을 비추고, 머물 때는 머리맡에 떠 있다.
    const r=U*P.size,waiting=P.y<=map.by.talk.y+2,hover=Math.sin(t*1.3)*U*.018
    let spot,big=U*(map.small?.25:.22),hold=20
    const frame=map.frame,corner=Math.max(U*.1,frame.x)
    if(waiting||landed){const slot=waiting?berth():map.last;spot={x:slot.cx,y:slot.cy+hover};big=slot.w;hold=landed?7:30}
    else{
      const aside=map.small&&post?.name==='app'?-1:post?.name==='app'||post?.name==='memory'||post?.name==='floor'?1:side
      // 앞설 때는 옥토버가 곧 지나갈 길 위에 둔다. 그 길은 글을 비켜 가도록 잡혀 있다.
      const way=qv<-20?-1:1,reach=r*(map.small?1.05:.92)
      let ahead=P
      for(let i=1;i<=12;i++){const p=map.at(clamp(q+way*vh*.05*i,0,map.end)),d=Math.hypot(p.x-P.x,p.y-P.y);ahead=p;if(d>=reach){ahead={x:mix(P.x,p.x,reach/d),y:mix(P.y,p.y,reach/d)};break}}
      const over=post?.name==='app'&&!map.small?[.74,-.12]:post?.name==='floor'&&map.small?[.7,.12]:[.56,-.6]
      spot={x:clamp(mix(P.x+r*aside*over[0],ahead.x,go),U*.1,map.w-U*.1),y:mix(P.y+r*over[1],ahead.y,go)+hover}
      hold=mix(20,64,go)
      // 사진에는 옥토버만 찍힌다. 물고기는 길을 앞서가다 말고 틀 위로 돌아 왼쪽 위 모서리 밖에서 기다린다.
      const beside=q>held.to?0:1-smooth(away('photo'),.75,1.3)
      spot={x:mix(spot.x,corner,beside),y:mix(spot.y,frame.y-Math.max(0,G.x-corner)*.45+hover,beside)}
      // 작은 글 뒤에 멈춰 서서 글자를 가리지 않게 그 아래로 비킨다.
      for(const b of map.quiet)if(Math.abs(spot.x-b.cx)<b.w/2+big*.75&&spot.y>b.y-big*.5&&spot.y<b.b+big*.62)spot.y=b.b+big*.62
      // 틀을 지나 오르내릴 때는 왼쪽 옆으로만 다닌다.
      if(G.y<frame.b&&spot.y>frame.cy)spot.x=Math.min(spot.x,corner)
      else if(G.y>frame.cy&&spot.y<frame.b)spot={x:corner,y:G.x>corner+U*.06?frame.b+U*.1:spot.y}
    }
    // 좁은 화면의 바닥에서는 작별 글을 지나지 않게 가까운 가장자리로 올라간 뒤 무리에 든다.
    if(landed&&map.small&&G.y>spot.y+U*.2){
      const edge=G.x<map.w/2?U*.04:map.w-U*.04
      spot={x:edge,y:Math.abs(G.x-edge)>U*.1?Math.max(G.y,map.by.floor.y-U*.3):spot.y}
    }
    if(Math.abs(spot.y-G.y)>vh*1.2){G.y=spot.y-Math.sign(spot.y-G.y)*vh*.9;G.x=spot.x;G.vx=G.vy=0}
    const drag=2*Math.sqrt(hold)*.9,along=waiting||landed?0:go
    G.vx+=(hold*(spot.x-G.x)-drag*(G.vx-P.vx*along))*dt;G.vy+=(hold*(spot.y-G.y)-drag*(G.vy-P.vy*along))*dt
    G.x+=G.vx*dt;G.y+=G.vy*dt
    // 헤엄치는 동안 배 뒤로 숨거나 뿔에 붙지 않게 떨어뜨린다.
    if(q<held.from&&G.y<frame.cy&&G.x>corner+U*.06)G.y=Math.min(G.y,frame.y-big*.35)
    if(!waiting&&!landed){const ox=G.x-P.x,oy=G.y-P.y,d=Math.hypot(ox,oy)||1,least=r*.62*go;if(d<least){G.x=P.x+ox/d*least;G.y=P.y+oy/d*least}}
    G.w+=(big-G.w)*toward(dt,3)
    // 그림은 왼쪽을 본다. 무리와 함께 있을 때는 그대로 둔다.
    const looks=(waiting||landed)&&Math.abs(G.vx)<U*.1?-1:Math.abs(G.vx)>U*.12?(G.vx>0?1:-1):(P.x>G.x?1:-1)
    G.face+=(looks-G.face)*toward(dt,7)
    guide.style.width=G.w.toFixed(1)+'px'
    guide.style.transform='translate3d('+(G.x-G.w/2).toFixed(1)+'px,'+(G.y-G.w/2).toFixed(1)+'px,0) scaleX('+((G.face<0?1:-1)*Math.max(.6,Math.abs(G.face))).toFixed(3)+') rotate('+(clamp(G.vy/U,-1,1)*-10).toFixed(1)+'deg)'
    // --- 등 뒤의 옅은 물빛. 어두운 물에서도 윤곽이 읽힌다.
    halo.style.width=halo.style.height=(U*P.size*2.3)+'px'
    halo.style.transform='translate3d('+P.x.toFixed(1)+'px,'+P.y.toFixed(1)+'px,0) translate(-50%,-50%)'
    halo.style.opacity=(smooth(depth,.12,.3)*(map.small?.55:.8)).toFixed(3)
    const f=map.by.floor,above=clamp((f.y-P.y)/U,0,1),width=U*f.size*.74
    contact.style.width=width+'px'
    contact.style.transform='translate3d('+(P.x-width/2).toFixed(1)+'px,'+(f.y+U*f.size*.475).toFixed(1)+'px,0)'
    contact.style.opacity=(1-smooth(above,.02,.55)).toFixed(3)
    // 바위를 떠날 때만 앞쪽 산호와 벼랑 위로 나온다. 온몸이 벼랑 아래로 내려온 뒤로는 늘 글 뒤에 있다.
    const front=here.station!=='home'&&here.station!=='talk'&&P.y-U*P.size*.4<map.ledge
    if(front!==on){on=front;deep.classList.toggle('front',front)}
    if(adrift!==(here.station!=='home')){adrift=!adrift;root.classList.toggle('adrift',adrift)}
    return {P,go,v,U,s,station,depth,landed,joy,size:P.size,moved:Math.hypot(P.x-before.x,P.y-before.y)}
  }
  const nostril=()=>({x:P.x+map.U*P.size*NOSE[0],y:P.y+map.U*P.size*NOSE[1]})
  const onScreen=(s,vh)=>{const h=map.U*P.size*.75;return P.y+h>s&&P.y-h<s+vh&&P.x+h>0&&P.x-h<map.w}
  function greetAt(name){
    if(name==='floor'){waveUntil=t+3.1;smileUntil=t+3.4}
    if(name==='app')smileUntil=t+1.8
    if(name==='memory')smileUntil=t+1.6
  }
  function watch(dt){
    const eye={x:P.x,y:P.y-map.U*P.size*.2-scrollY}
    let x=0,y=0,strength=0
    // 사진인 척하는 동안에는 무엇도 쳐다보지 않는다.
    if(station==='photo'||dozing);
    else if(pointer&&t<pointer.until&&go<.5){x=(pointer.x-eye.x)/(map.w*.4);y=(pointer.y-eye.y)/(map.vh*.45);strength=1}
    else if(t<glance.until){x=glance.gx;y=glance.gy;strength=1}
    const k=toward(dt,5)
    glance.x+=(clamp(x,-1,1)-glance.x)*k;glance.y+=(clamp(y,-1,1)-glance.y)*k;glance.on+=(strength-glance.on)*k
  }
  const lookAt=(element,seconds=2.6)=>{
    const b=element.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2
    glance.gx=clamp((x-P.x)/(map.w*.35),-1,1);glance.gy=clamp((y-(P.y-scrollY))/(map.vh*.45),-1,1);glance.until=t+seconds
  }
  async function begin(){
    if(ready||failed)return
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,depth:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true})
    if(!gl||!('DecompressionStream' in window)){failed=true;return}
    canvas.addEventListener('webglcontextlost',()=>{failed=true;ready=false;actor=undefined;hide();emit('lost')})
    measure()
    const made=await modules.diver(canvas,gl,{light})
    // 셰이더는 처음 그릴 때 만들어진다. 한 장을 그려 봐야 고장을 알 수 있다.
    if(!failed)made.frame(1/60,{})
    if(failed||made.broken){made.dispose();failed=true;console.warn('실시간 예띠를 그리지 못해 그림으로 보여 드립니다.');return}
    actor=made;ready=true
    if(level)actor.quality(level)
    if(!light)setTimeout(()=>{if(!level)actor?.rich()},900)
  }
  // 사진의 흔들림이 멈춘 다음에 바탕 자리를 다시 잰다.
  const show=()=>{root.classList.add('diving');dirty=true}
  const hide=()=>{root.classList.remove('diving')}
  // --- 손길. 서 있거나 떠서 쉴 때 털을 쓰다듬을 수 있다. 헤엄칠 때와 사진인 척할 때는 아니다.
  let grip=null,stroked=0
  function stroke(e){
    if(!actor||go>.12||!station||station==='photo'||close>.05||e.target.closest?.('a,summary,button:not(.host,.sender)'))return release()
    const x=(e.clientX-P.x)/map.side*modules.SPAN,y=-(e.clientY+scrollY-P.y)/map.side*modules.SPAN
    if(Math.abs(x)>.42*P.size||y>.46*P.size||y<-.52*P.size)return release()
    if(grip)actor.touch(x,y,x-grip.x,y-grip.y)
    else actor.touch(x,y,0,0,.7)
    grip={x,y};stroked=t
  }
  const release=()=>{grip=null;actor?.lift()}
  for(const type of ['pointermove','pointerdown','keydown','wheel','touchmove'])addEventListener(type,()=>{idle=t},{passive:true})
  addEventListener('pointermove',e=>{if(e.pointerType==='mouse')pointer={x:e.clientX,y:e.clientY,until:t+2.2};if(ready&&map)stroke(e)},{passive:true})
  addEventListener('pointerdown',e=>{if(ready&&map&&e.button<1)stroke(e)},{passive:true})
  root.addEventListener('pointerleave',release,{passive:true})
  for(const type of ['pointerup','pointercancel'])addEventListener(type,e=>{if(e.pointerType!=='mouse')release()},{passive:true})
  const invalid=()=>{dirty=true}
  addEventListener('resize',invalid);addEventListener('pageshow',invalid);addEventListener('load',invalid)
  document.addEventListener('visibilitychange',invalid)
  const sizes=new ResizeObserver(invalid)
  for(const s of ['main','.host','.porthole','.phones','.portrait'])sizes.observe($(s))
  // 흔들리는 사이에 잰 사진 자리는 틀릴 수 있어서 멈춘 뒤에 다시 잰다.
  $('.portrait').addEventListener('animationend',invalid)
  return {
    begin,show,hide,step,lookAt,
    on(f){listeners.add(f)},
    get pose(){return {...pose,go,landed,close}},get landed(){return landed},get ready(){return ready},get failed(){return failed},get station(){return station},get map(){return map},get at(){return P},get calm(){return go<.02},
    seat(){if(!map||dirty)measure();seat()},
    greet(){if(!ready)return false;if(station==='photo')return true;if(pose.drive<.1&&go<.2)actor.greet();else smileUntil=t+2.2;return true},
    nod(){actor?.nod();smileUntil=t+1.6},
    wink(){posed=-1;actor?.wink()},
    think(seconds=2.8){chinUntil=t+seconds},
    quality(next){level=next;posed=0;actor?.quality(next)}
  }
}
