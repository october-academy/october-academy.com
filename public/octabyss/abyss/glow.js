// 바닥의 빛. 옥토버가 내려서면 플랑크톤이 깨어나고, 손이 지나간 물을 따라 빛나며 흐른다.
// 건드린 물에서만 밝아지므로 가만히 두면 다시 어두워진다. 문서 좌표로 움직인다.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const TAU=Math.PI*2
export function openGlow(canvas,floor){
  const c=canvas.getContext('2d'),motes=[]
  const spark=(core,ring)=>{const e=document.createElement('canvas');e.width=e.height=64;const g=e.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,core);r.addColorStop(.12,core);r.addColorStop(.26,ring+'.42)');r.addColorStop(.6,ring+'.09)');r.addColorStop(1,ring+'0)');g.fillStyle=r;g.fillRect(0,0,64,64);return e}
  const colors=[spark('#eafffb','rgba(74,240,220,'),spark('#e6fbff','rgba(84,186,255,'),spark('#fff6d8','rgba(255,196,110,')]
  const halo=(()=>{const e=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(70,214,226,.9)');r.addColorStop(.4,'rgba(50,150,210,.34)');r.addColorStop(1,'rgba(30,90,170,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return e})()
  let w=0,h=0,scale=1,t=0,area={top:0,bottom:1,h:1},drawn=false,flash=9
  const hand={x:0,y:0,vx:0,vy:0,px:0,py:0,at:-9,fresh:true}
  const size=()=>{
    w=innerWidth;h=innerHeight;scale=Math.min(1.5,devicePixelRatio||1)
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
    const b=floor.getBoundingClientRect(),top=b.top+scrollY
    area={top:top+b.height*.04,bottom:top+b.height*.93};area.h=area.bottom-area.top
    const count=Math.round(clamp(w*h/4300,110,320))
    while(motes.length<count){const k=Math.random();motes.push({x:Math.random()*w,y:area.top+Math.random()*area.h,vx:0,vy:0,r:2.4+Math.random()**3*8,p:Math.random()*TAU,k:k<.6?0:k<.88?1:2,e:0,f:Math.random()})}
    motes.length=count
    for(const m of motes){if(m.x>w)m.x=Math.random()*w;if(m.y<area.top||m.y>area.bottom)m.y=area.top+Math.random()*area.h}
  }
  size()
  new ResizeObserver(size).observe(document.body)
  addEventListener('resize',size)
  const touch=(x,y)=>{if(t-hand.at>.4)hand.fresh=true;hand.x=x;hand.y=y+scrollY;hand.at=t;if(hand.fresh){hand.px=hand.x;hand.py=hand.y;hand.vx=hand.vy=0;hand.fresh=false}}
  addEventListener('pointermove',e=>touch(e.clientX,e.clientY),{passive:true})
  addEventListener('pointerdown',e=>{touch(e.clientX,e.clientY);if(e.button<1)hand.tap=1},{passive:true})
  // 스크롤하는 손가락도 물을 젓는다.
  addEventListener('touchmove',e=>touch(e.touches[0].clientX,e.touches[0].clientY),{passive:true})
  const clear=()=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);drawn=false;canvas.hidden=true}
  canvas.hidden=true
  return {
    clear,
    get motes(){return motes},
    // 작별 인사를 하면 옥토버 둘레에서 빛이 한 번 퍼진다.
    burst(){flash=0},
    frame(dt,{lit=0,diver}={}){
      t+=dt;flash+=dt
      const s=scrollY
      if(lit<.01||area.top>s+h||area.bottom<s){if(drawn)clear();return}
      if(!drawn)canvas.hidden=false
      drawn=true
      const live=clamp(1-(t-hand.at)/1.6),n=1-Math.exp(-dt*14)
      hand.vx+=((hand.x-hand.px)/dt-hand.vx)*n;hand.vy+=((hand.y-hand.py)/dt-hand.vy)*n
      hand.px=hand.x;hand.py=hand.y
      const speed=Math.hypot(hand.vx,hand.vy),stir=clamp(speed/520),reach=clamp(w*.19,130,270)
      const tap=hand.tap?1:0;hand.tap=0
      const body=diver&&diver.landed?{x:diver.P.x,y:diver.P.y-diver.U*diver.size*.06,r:diver.U*diver.size*.56}:null,joy=diver?.joy||0
      const ring=body&&flash<1.6?body.r*.5+flash*w*.42:0
      c.setTransform(scale,0,0,scale,0,0);c.clearRect(0,0,w,h)
      c.globalCompositeOperation='lighter'
      if(live>0&&hand.y>area.top&&hand.y<area.bottom){c.globalAlpha=lit*live*(.1+.14*stir);c.drawImage(halo,hand.x-reach*1.5,hand.y-s-reach*1.5,reach*3,reach*3)}
      const slow=Math.exp(-1.7*dt)
      for(const m of motes){
        // 바다의 느린 흐름
        let ax=Math.sin(m.y*.006+t*.21+m.p)*13,ay=Math.cos(m.x*.005+t*.17+m.p*2)*10-2,wake=0
        if(live>0){
          const dx=hand.x-m.x,dy=hand.y-m.y,d=Math.hypot(dx,dy)||1,near=Math.exp(-d*d/(reach*reach))
          if(near>.01){
            // 손을 따라가되 손끝에 뭉치지 않고 둘레를 돈다.
            const pull=(d>reach*(.2+.7*m.f)?300:-220)*live,turn=(m.p>Math.PI?1:-1)*150*live*(.35+stir)
            ax+=near*(dx/d*pull-dy/d*turn+hand.vx*1.5);ay+=near*(dy/d*pull+dx/d*turn+hand.vy*1.5)
            wake=near*(.34*live+.95*stir)
            if(tap){m.vx-=dx/d*near*330;m.vy-=dy/d*near*330;wake=near*1.3}
          }
        }
        if(body){
          const dx=m.x-body.x,dy=m.y-body.y,d=Math.hypot(dx,dy)||1,orbit=body.r*(.95+.75*m.f)
          // 쓰다듬어 기분이 좋으면 둘레로 모여 돈다.
          if(joy>.05&&d<body.r*3){const g=joy*Math.exp(-(((d-orbit)/body.r)**2));ax+=joy*(-dx/d*(d-orbit)*1.6-dy/d*150);ay+=joy*(-dy/d*(d-orbit)*1.6+dx/d*150);wake=Math.max(wake,g*.85)}
          if(ring){const g=Math.exp(-(((d-ring)/70)**2))*(1-flash/1.6);wake=Math.max(wake,g*1.3);ax+=dx/d*g*420;ay+=dy/d*g*420}
        }
        m.vx=clamp((m.vx+ax*dt)*slow,-420,420);m.vy=clamp((m.vy+ay*dt)*slow,-420,420)
        m.x+=m.vx*dt;m.y+=m.vy*dt
        if(m.x<-20)m.x=w+20;else if(m.x>w+20)m.x=-20
        if(m.y<area.top){m.y=area.top;m.vy=Math.abs(m.vy)*.4}else if(m.y>area.bottom){m.y=area.bottom;m.vy=-Math.abs(m.vy)*.4}
        m.e+=(wake-m.e)*(1-Math.exp(-dt*(wake>m.e?11:1.15)))
        const y=m.y-s
        if(y<-40||y>h+40)continue
        const edge=clamp((m.y-area.top)/90)*clamp((area.bottom-m.y)/60)
        const a=lit*edge*clamp(.2+.1*Math.sin(t*1.3+m.p*3)+m.e*.95),r=m.r*(1.5+1.9*Math.min(1,m.e))
        if(a<.01)continue
        c.globalAlpha=a
        c.drawImage(colors[m.k],m.x-r,y-r,r*2,r*2)
      }
      c.globalCompositeOperation='source-over';c.globalAlpha=1
    }
  }
}
