// 첫 화면의 살아 있는 바다. /octabyss/dive/water.js에서 옥토버를 뺀 나머지다. 시계는 abyss.js가 돌린다.
const $=s=>document.querySelector(s)
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
export function openSea({modules,light}){
  const sea=$('.sea'),host=$('.host'),back=$('#light'),front=$('#shoal'),copy=$('.copy'),root=document.documentElement
  let scene,where={},art,failed=false,painting=false,level=0
  const plate=()=>{
    const fits=[...document.querySelectorAll('.lagoon source')].find(s=>matchMedia(s.media).matches)
    return /reef-(\w+)\.webp/.exec(fits?.srcset||$('.lagoon img').src)?.[1]||'wide'
  }
  const measure=()=>{
    const box=sea.getBoundingClientRect(),words=copy.getBoundingClientRect()
    where={w:box.width,h:box.height}
    const W=host.offsetWidth,H=host.offsetHeight,x=host.offsetLeft,y=host.offsetTop-.44*H
    where.host={x,y,rx:W*.43,ry:H*.46,left:x-W/2,top:host.offsetTop-.94*H,W,H}
    where.words={l:words.left-box.left-24,r:words.right-box.left+10,t:words.top-box.top-30,b:words.bottom-box.top+16}
    const range=document.createRange()
    range.selectNodeContents($('#hello'))
    where.words.r=range.getBoundingClientRect().right-box.left+26
    // 물고기가 말풍선을 비켜 간다. 점 세 개든 인사든 보이는 쪽을 잰다.
    if(scrollY<4){
      const said=$('#greeting').getBoundingClientRect(),tag=said.width?said:$('.greet-tip').getBoundingClientRect()
      if(tag.width)where.bubble={l:tag.left-box.left,r:tag.right-box.left,t:tag.top-box.top,b:tag.bottom-box.top}
    }
    scene?.stage(where)
  }
  const visible=()=>scrollY<sea.offsetHeight-(parseFloat(getComputedStyle(root).scrollPaddingTop)||0)-3
  const giveUp=error=>{
    if(failed)return
    failed=true
    back.style.display=front.style.display='none'
    root.classList.remove('wet')
    scene?.dispose()
    scene=undefined
    if(error)console.warn('살아 있는 첫 화면을 열지 못해 그림으로 보여 드립니다.',error)
  }
  const context=(canvas,alpha,depth)=>canvas.getContext('webgl2',{alpha,antialias:false,depth,powerPreference:'high-performance',failIfMajorPerformanceCaveat:true})
  async function repaint(){
    if(painting||!scene)return
    painting=true
    try{while(scene&&art!==plate()){const next=plate();await scene.repaint(next);art=next}measure()}
    catch(error){giveUp(error)}
    finally{painting=false}
  }
  async function begin(){
    if(scene||failed)return
    try{
      const backGL=context(back,false,true),frontGL=context(front,true,true)
      if(!backGL||!frontGL||!backGL.getExtension('EXT_color_buffer_float')&&!backGL.getExtension('EXT_color_buffer_half_float'))return
      for(const c of [back,front])c.addEventListener('webglcontextlost',()=>giveUp())
      art=plate()
      const made=await modules.ocean({back,front,backGL,frontGL,art,light})
      // 셰이더를 기다리는 사이에 그래픽 장치를 잃었으면 정지 그림으로 둔다.
      if(failed){made.dispose();return}
      made.frame(.05,0)
      if(made.broken){made.dispose();throw Error('바다 셰이더')}
      scene=made
      if(level)made.quality(level)
      measure()
      await repaint()
    }catch(error){giveUp(error)}
  }
  const at=e=>{const b=sea.getBoundingClientRect();return [e.clientX-b.left,e.clientY-b.top]}
  const inside=y=>scene&&visible()&&y>=0&&y<=where.h
  addEventListener('pointermove',e=>{const [x,y]=at(e);if(inside(y))scene.move(x,y);else scene?.leave()},{passive:true})
  addEventListener('pointerdown',e=>{
    if(e.button>0||e.target.closest?.('dialog'))return
    const [x,y]=at(e)
    if(!inside(y))return
    scene.move(x,y,true)
    const control=e.target.closest?.('a,button')
    if(!control)scene.splash(x,y)
    else if(control===host)scene.splash(x,y,.45)
  },{passive:true})
  for(const type of ['pointerup','pointercancel'])addEventListener(type,e=>{if(e.pointerType!=='mouse')scene?.leave()},{passive:true})
  root.addEventListener('pointerleave',()=>scene?.leave(),{passive:true})
  let before=scrollY
  addEventListener('scroll',()=>{const v=scrollY-before;before=scrollY;if(scene&&visible())scene.scroll(-v*.00045)},{passive:true})
  addEventListener('resize',()=>{if(!scene)return;measure();if(art!==plate())repaint()})
  return {
    begin,visible,measure,
    frame(dt){
      if(!scene||!visible())return
      scene.frame(dt,clamp(scrollY/sea.offsetHeight))
      root.classList.add('wet')
    },
    // 바다가 아직 만들어지는 중이면 기억해 두었다가 다 되면 적용한다.
    quality(next){level=next;scene?.quality(next)}
  }
}
