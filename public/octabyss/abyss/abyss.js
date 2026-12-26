// 첫 페이지, 잠수. 대화와 달 선택의 내용은 /octabyss/dive/dive.js와 같고, 옥토버의 몸과 길만 바꿨다.
import {openDiver} from './diver.js'
import {openSea} from './sea.js'
import {openSnow} from './snow.js'
import {openGlow} from './glow.js'
import {recall} from './recall.js'
const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const root = document.documentElement
const still = () => root.hasAttribute('data-still')
const motionAllowed = () => !still() && !document.hidden && !navigator.connection?.saveData
function fadeIn(element) {
  if (still()) return
  element.animate([{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:210,easing:'ease-out'})
}

// 실시간 몸이 없는 기기에서는 그림이 갸웃하는 것으로 대답한다.
function sway(image) {
  if(!still())image.animate([{rotate:'0deg'},{rotate:'-3deg'},{rotate:'2deg'},{rotate:'0deg'}],{duration:900,easing:'ease-in-out'})
}

// A button hides the roles inside it, so the greeting is also said outside.
const said=$('#said')
function announce(text) {
  said.textContent=''
  setTimeout(()=>{said.textContent=text},50)
}

let closeGreeting
const hello = $('#greeting')
function call(text,seconds=4){
  hello.textContent = text
  announce(text)
  fadeIn(hello)
  sea.measure()
  if(moving())diver.greet()
  else sway($('.host img'))
  clearTimeout(closeGreeting)
  closeGreeting = setTimeout(()=>{hello.textContent='';sea.measure()},seconds*1000)
}
$('.host').addEventListener('click',()=>call('안녕, 난 예띠야!'))
// 다시 온 사람은 알아보고 먼저 인사한다. 이미 내려가고 있으면 부르지 않는다.
const visit=recall()
let welcomed=false
function welcome(){
  if(welcomed||!visit.again||scrollY>innerHeight*.3)return
  welcomed=true
  setTimeout(()=>{if(scrollY<innerHeight*.3&&!hello.textContent)call(visit.floor?'또 왔네! 오늘도 바닥까지 가 볼래?':'또 왔네, 반가워!',5.5)},700)
}

// 작별. 바닥에 내려서면 한 번, 누르면 다시 한 번 인사한다.
const parting=$('.farewell'), sender=$('.sender'), seeYou=$('#seeyou')
let closeGoodbye
sender.addEventListener('click',()=>{
  seeYou.textContent='응, 또 봐!'
  announce(seeYou.textContent)
  fadeIn(seeYou)
  if(moving()){diver.greet();glow.burst()}
  else sway($('.sender img'))
  clearTimeout(closeGoodbye)
  closeGoodbye=setTimeout(()=>{seeYou.textContent=''},4000)
})
function once(element,threshold,act) {
  new IntersectionObserver(([entry],watch)=>{
    if(!entry.isIntersecting)return
    watch.disconnect()
    act()
  },{threshold}).observe(element)
}
$('.app').classList.add('armed')
once($('.phones'),.35,()=>$('.app').classList.add('seen'))

// Handwritten branches. No mic, account, external calls or saved answers.
const topics = {
  listen:[
    ['퇴근길에 한 정거장 먼저 내렸어. 오늘은 조언 말고 그냥 들어 줘.', '응, 듣고 있어. 천천히 걸으면서 얘기해.', 'hear'],
    ['집에선 괜찮은 척해야 하거든.', '어휴, 그것도 일이네.', 'nod'],
    ['오늘은 여기까지만.', '응. 조심히 들어가.', 'nod']
  ],
  message:[
    ['어제 동생한테 말을 너무 심하게 했어. 사과 문자 한 줄만 도와줘.', '“어제 내가 말을 심하게 했어. 미안해.”', 'think'],
    ['조금만 더 다정하게.', '“어제 내가 날카롭게 말해서 미안해. 네 얘기 더 들어 보고 싶어.”', 'nod'],
    ['아직 보낼 마음은 안 나.', '응. 사과하고 싶어도 지금 바로 보낼 필요는 없지.', 'hear'],
    ['어제 그 문자 보냈어. 동생이 밥 먹자네.', '먼저 사과할 말을 고르더니, 오늘은 같이 밥 먹자는 답이 왔네.', 'nod']
  ],
  photo:[
    ['어제 그 사진, 엄마한테 보냈어.', '옛집 담장에 핀 수국 사진? 엄마가 좋아하신다던 그 꽃.', 'nod'],
    ['어제 내가 뭐랬지?', '“옛집 담장에 수국이 폈어. 엄마가 참 좋아하는 꽃이야.” 이렇게 말했어.', 'hear'],
    ['아, 수국 좋아하는 건 아빠야.', '수국을 좋아하는 건 아빠고, 사진을 보낸 건 엄마한테구나.', 'nod'],
    ['아빠 생신에 꽃 사 가려고. 뭐가 좋을까?', '수국 한 다발 어때? 아빠가 좋아하시는 꽃이라고 했잖아.', 'think']
  ]
}
const scene = $('#talk')
const starters = all('[data-topic]')
const follow = all('[data-follow]')
let topic = 'listen'
function say(key, turn = 0) {
  topic = key
  // The water around the glass follows the picked line. See 'Story scenery'.
  scene.dataset.story=key
  scene.dataset.turn=turn
  const lines = topics[key]
  const [prompt, reply, action] = lines[turn]
  starters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.topic===key)))
  $('#my-line span:last-child').textContent=prompt
  $('#their-line').textContent=reply
  $('#previous').hidden=!turn
  const hasNextDay=(key==='photo'&&turn===2)||(key==='message'&&turn===1)
  const extra=$('#later')
  extra.hidden=!hasNextDay
  if(hasNextDay) extra.querySelector('span').textContent=key==='photo'?'며칠 뒤, 생신 선물 물어보기':'다음 날, 동생의 답장 얘기하기'
  $('.turn-label').hidden=!!turn
  $('.exchange').toggleAttribute('data-later',turn===3)
  $('.script .label').textContent=turn!==3?'미리 쓴 대화 예시':(key==='message'?'다음 날의 대화 예시':'며칠 뒤의 대화 예시')
  follow.forEach((button,index)=>{
    button.hidden=!!turn
    button.querySelector('span').textContent=lines[index+1][0]
  })
  if(turn) (hasNextDay?extra:$('#previous')).focus({preventScroll:true})
  fadeIn($('.exchange'))
  perform(action)
}
// 글이 먼저 바뀌고, 몸짓은 그 뒤에 한 번만 나온다.
let gesture, pending
function act(action) {
  if(action==='nod')diver.nod()
  else if(action==='think')diver.think(3.4)
  else {diver.think(2.6);diver.lookAt($('.exchange'),2.6)}
}
function perform(action) {
  clearTimeout(gesture)
  if(!moving())return
  gesture=setTimeout(()=>{
    // 아직 방울로 오는 중이면 도착해서 한 번 한다.
    if(diver.station==='talk')act(action)
    else pending=action
  },150)
}
starters.forEach(btn=>btn.addEventListener('click',()=>say(btn.dataset.topic)))
follow.forEach((button,index)=>button.addEventListener('click',()=>say(topic,index+1)))
$('#later').addEventListener('click',()=>say(topic,3))
$('#previous').addEventListener('click',()=>{
  say(topic)
  follow[0].focus({preventScroll:true})
})
$('#see-source').addEventListener('click',()=>$('.p-source-ko-59').click())

const moments = {
  4:['퇴근길에 매일 같이 걷는 친구가 있어. 같이 마라톤 출발선에도 서 보고 싶어.', '“오, 마라톤! 매일 같이 걷는 사이면 발은 벌써 맞네.”', '같이 뛰면 좋겠다.'],
  7:['우리 이번 가을에 같이 신청하기로 했어.', '“봄에 같이 서 보고 싶다던 그 친구랑? 둘이 마음이 맞았네.”', '가을을 약속한 날.'],
  10:['우리 오늘 번호표 달고 나란히 섰어!', '“봄부터 그 친구랑 출발선에 서 보고 싶댔잖아. 오늘이 그날이네.”', '우리 진짜 같이 왔다!']
}
const dates=all('[data-month]')
function viewMonth(button) {
  const month=button.dataset.month
  const [line,answer,note]=moments[month]
  dates.forEach(btn=>btn.setAttribute('aria-pressed', String(btn===button)))
  $('#event').lastChild.nodeValue=line
  $('#moment').textContent=answer
  $('.manta figcaption').textContent=note
  $('.manta').dataset.month=month
  const poster=$('.current img')
  poster.src='/octabyss/assets/paper-rays'+(month==='10'?'':'-'+month)+'.webp'
  poster.alt=month==='10'?'1024번과 1025번 번호표로 접은 두 마리 가오리가 나란히 헤엄치는 모습':'종이 가오리 두 마리가 조금씩 가까워지는 모습'
  paper?.choose(month)
  fadeIn($('.page'))
}
dates.forEach(button=>button.addEventListener('click',()=>viewMonth(button)))

let paper
const desktop=matchMedia('(min-width:901px)')
function layer(canvas,create) {
  let inSight=false, requested=false, scene
  async function update(){
    // Defer mobile graphics until the story is actually in view.
    const permitGPU=desktop.matches || (canvas.id==='folds' && (navigator.hardwareConcurrency||2)>=4 && (navigator.deviceMemory||4)>=4)
    const permitted=inSight && motionAllowed() && permitGPU
    if(!permitted) return scene?.stop()
    if(scene) return scene.start()
    if(requested) return
    requested=true
    try {
      const gl=canvas.getContext('webgl2',{alpha:true,antialias:canvas.id==='folds',depth:canvas.id==='folds',powerPreference:'low-power',failIfMajorPerformanceCaveat:true})
      if(!gl){canvas.dataset.mode='static';return}
      const effects=await load()
      scene=create(effects,gl)
      update()
    } catch(error) {
      canvas.dataset.mode='static-error'
      canvas.hidden=true
      console.warn('수중 모션을 불러오지 못했습니다.',error)
    }
  }
  new IntersectionObserver(([entry])=>{inSight=entry.isIntersecting;update()}).observe(canvas)
  desktop.addEventListener('change',update)
  document.addEventListener('visibilitychange',update)
  document.addEventListener('motionchange',update)
}
// --- 한 마리, 한 시계
const params=new URLSearchParams(location.search),film=params.has('film')
const light=matchMedia('(hover:none)').matches||innerWidth<=900
let loading
const load=()=>loading??=import('./light.js')
const modules={}
const diver=openDiver({modules,light}),sea=openSea({modules,light}),snow=openSnow($('#snow')),glow=openGlow($('#glow'),parting)
const moving=()=>diver.ready&&motionAllowed()
const mast=$('.mast')
let raf=0,last=0,slow=0,even=0,seen=0,level=0,litness=0,stirred=0
for(const type of ['scroll','pointerdown','pointermove','touchmove'])addEventListener(type,()=>{stirred=performance.now()},{passive:true})
function tick(dt){
  sea.frame(dt)
  const state=diver.ready?diver.step(dt):undefined
  litness+=((parting.classList.contains('lit')?1:0)-litness)*(1-Math.exp(-dt*1.6))
  const deep=state?state.depth:Math.min(1,scrollY/Math.max(1,root.scrollHeight-innerHeight))
  snow.frame(dt,{depth:Math.max(deep,scrollY/Math.max(1,root.scrollHeight-innerHeight)),lit:litness,diver:state})
  glow.frame(dt,{lit:litness,diver:state})
}
function frame(now){
  raf=requestAnimationFrame(frame)
  let dt=(now-last)/1000
  // 휴대폰에서 글을 읽느라 가만히 있으면 절반만 그린다. 건드리거나 헤엄치기 시작하면 바로 돌아온다.
  if(!diver.calm||sea.visible())stirred=now
  const resting=light&&now-stirred>3500
  if(dt<(level>1||resting?1/32:.0105))return
  last=now
  if(dt>.25)dt=.016
  // 느리면 두 번까지 낮춘다. 다시 올리지는 않는다.
  if(resting)seen=slow=even=0
  else if(level<2){
    seen++;slow+=dt>.0215?1:0;even+=dt>.03&&dt<.037?1:0
    // 한 번 낮춰도 33ms로 고르면 기기가 느린 것이 아니라 저전력 모드의 화면 주기다. 더 낮추지 않는다.
    if(seen===90){if(slow>45&&!(level===1&&even>75)){level++;sea.quality(level);diver.quality(level)}seen=slow=even=0}
  }
  tick(Math.min(dt,.05))
}
const viewer=$('#viewer')
function sync(){
  // 정지 그림을 거두는 그 순간에 한 장을 바로 그린다. 미루면 빠른 화면에서 옥토버가 한두 장 사라진다.
  const run=modules.SPAN&&motionAllowed()&&!viewer.open
  if(diver.ready&&motionAllowed()){if(!root.classList.contains('diving')){if(!diver.landed)parting.classList.remove('lit');diver.seat();diver.show();tick(.016)}}
  else if(!document.hidden){diver.hide();if(still()){snow.clear();glow.clear();parting.classList.add('lit');root.classList.remove('wet')}}
  if(film)return
  if(run&&!raf){last=performance.now();raf=requestAnimationFrame(frame)}
  if(!run&&raf){cancelAnimationFrame(raf);raf=0}
}
for(const type of ['motionchange','visibilitychange'])document.addEventListener(type,sync)
new MutationObserver(sync).observe(viewer,{attributes:true,attributeFilter:['open']})
const bar=()=>mast.classList.toggle('solid',scrollY>30)
addEventListener('scroll',bar,{passive:true});bar()
// 몸이 없을 때(움직임 끔, WebGL 없음)도 바닥에는 불이 켜져 있다.
once(sender,.6,()=>{if(!moving())parting.classList.add('lit')})
const portrait=$('.portrait')
diver.on((type,name)=>{
  // 옥토버가 안에 있는 동안 사진은 흔들리지 않고, 빠져나가면 한 번 크게 흔들린다.
  if(type==='arrive'&&name==='photo')portrait.classList.remove('left')
  if(type==='leave'&&name==='photo')portrait.classList.add('left')
  // 밑줄이 그어지는 차례대로 통화 폰, 채팅 폰을 본다.
  if(type==='arrive'&&name==='app'){
    diver.lookAt($('.p-call-ko-59'),1.2)
    setTimeout(()=>{if(diver.station==='app')diver.lookAt($('.p-chat-ko-59'),1.3)},1350)
  }
  if(type==='petted')snow.puff(name.x,name.y,5,60,1.1)
  if(type==='woke')snow.puff(name.x,name.y,5,16,.8)
  if(type==='landed'){visit.reached();parting.classList.add('lit');snow.sand(name.x,name.y,name.w)}
  if(type==='lifted')parting.classList.remove('lit')
  if(type==='lost')parting.classList.add('lit')
  if(type==='arrive'){if(name==='talk'&&pending)act(pending);pending=undefined}
})
for(const item of all('.faq details'))item.addEventListener('toggle',()=>{
  // 사진인 척하는 중이라 고개는 돌리지 않고 눈만 한 번 깜빡인다.
  if(item.open&&moving()&&diver.station==='photo')diver.wink()
})
dates.forEach(button=>button.addEventListener('click',()=>{if(moving()&&diver.station==='memory'){diver.lookAt($('.current'),2.4);diver.nod()}}))
// 휴대폰은 건드리거나 내려가거나 잠깐 머문 다음에 무거운 모델을 받는다. 느린 망에서는 시간만으로 받지 않는다.
// 바다를 만드는 동안 두드린 것도 센다.
let touched=false
addEventListener('pointerdown',()=>{touched=true},{once:true,passive:true})
const settled=()=>!light||touched||scrollY>4?Promise.resolve():new Promise(resolve=>{
  const slowNet=/2g|3g/.test(navigator.connection?.effectiveType||'')
  const go=()=>{clearTimeout(timer);for(const type of ['scroll','pointerdown'])removeEventListener(type,go);resolve()}
  const timer=slowNet?0:setTimeout(go,2200)
  for(const type of ['scroll','pointerdown'])addEventListener(type,go,{passive:true})
})
async function enhance(){
  layer($('#folds'),({swim},gl)=>{
    paper=swim($('#folds'),gl)
    paper.choose($('.manta').dataset.month||'10')
    return paper
  })
  if((navigator.hardwareConcurrency||4)<4||(navigator.deviceMemory||4)<4)return
  let opening=false
  const start=async()=>{
    if(!motionAllowed()||modules.SPAN||opening)return
    opening=true
    try{
      Object.assign(modules,await load())
      // 중간에서 열었으면 보이지 않는 첫 바다보다 옥토버를 먼저 부른다.
      const top=sea.visible()&&!/^#(?!top$)./.test(location.hash)
      if(top)await sea.begin()
      sync()
      await settled()
      await diver.begin()
      if(!top){sync();await sea.begin()}
    }catch(error){console.warn('실시간 장면을 열지 못해 그림으로 보여 드립니다.',error)}
    finally{opening=false}
    if(film)window.__abyss={tick,diver,sea,snow,glow,root}
    sync()
    welcome()
  }
  document.addEventListener('motionchange',start)
  await start()
}
window.addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(enhance)),{once:true})
