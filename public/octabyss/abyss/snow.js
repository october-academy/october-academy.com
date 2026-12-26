// 물속의 알갱이. 얕은 곳에서는 기포가 오르고, 깊은 곳에서는 바다눈이 내리고,
// 바닥에 닿으면 빛 알갱이가 떠오른다. 화면에 고정된 2D 캔버스 한 장이다.
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const TAU=Math.PI*2
export function openSnow(canvas){
  const c=canvas.getContext('2d')
  let w=0,h=0,scale=1,t=0,last=0
  const dot=(inner,outer)=>{const e=document.createElement('canvas');e.width=e.height=32;const g=e.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,inner);r.addColorStop(.35,outer);r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,32,32);return e}
  const white=dot('rgba(232,244,255,.95)','rgba(190,220,245,.34)'),warm=dot('rgba(255,240,200,1)','rgba(255,190,110,.42)'),dust=dot('rgba(150,196,206,.8)','rgba(96,150,170,.4)')
  const pearl=(()=>{const e=document.createElement('canvas');e.width=e.height=48;const g=e.getContext('2d');g.strokeStyle='rgba(205,246,255,.8)';g.lineWidth=2.4;g.beginPath();g.arc(24,24,20,0,TAU);g.stroke();const r=g.createRadialGradient(20,18,2,24,24,21);r.addColorStop(0,'rgba(210,250,255,.05)');r.addColorStop(1,'rgba(150,225,250,.24)');g.fillStyle=r;g.fill();g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=3;g.beginPath();g.arc(24,24,14,3.6,4.6);g.stroke();return e})()
  const flakes=[],bubbles=[],grains=[]
  const size=()=>{
    w=innerWidth;h=innerHeight;scale=Math.min(1.5,devicePixelRatio||1)
    canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
    const count=Math.round(clamp(w*h/14500,26,96))
    while(flakes.length<count)flakes.push({x:Math.random(),y:Math.random(),z:.3+Math.random()*.9,p:Math.random()*TAU,s:Math.random()})
    flakes.length=count
  }
  size()
  addEventListener('resize',size)
  let breath=0
  return {
    // 숨을 내쉰 자리에서 기포가 오른다. 문서 좌표.
    puff(x,y,n=3,spread=14,big=1){for(let i=0;i<n&&bubbles.length<90;i++)bubbles.push({x:x+(Math.random()-.5)*spread,y:y+(Math.random()-.5)*spread,r:(1.8+Math.random()**2*7.5)*big,v:46+Math.random()*50,p:Math.random()*TAU,age:0,life:1.5+Math.random()*1.7})},
    frame(dt,{depth=0,lit=0,diver}={}){
      t+=dt
      const s=scrollY,moved=s-last;last=s
      c.setTransform(scale,0,0,scale,0,0)
      c.clearRect(0,0,w,h)
      const fall=clamp((depth-.2)/.22),amount=fall
      if(amount>.01)for(const f of flakes){
        f.y+=((9+13*f.z)*(1-1.9*lit)*dt-moved*.42*f.z)/h
        f.x+=(Math.sin(t*.32+f.p)*5*dt)/w
        f.y-=Math.floor(f.y);f.x-=Math.floor(f.x)
        const r=(1.1+f.s*f.s*3.6)*f.z*1.9,twinkle=.55+.45*Math.sin(t*(.6+f.s)+f.p)
        c.globalAlpha=amount*(.2+.5*f.s)*(.6+.4*twinkle)
        c.drawImage(lit>.4&&f.s>.62?warm:white,f.x*w-r,f.y*h-r,r*2,r*2)
      }
      if(diver){
        breath-=dt*(1+diver.go*5)
        if(breath<0&&diver.depth>.02&&diver.depth<.985){
          breath=1.5+Math.random()*1.2
          const n=diver.go>.4?3:2
          this.puff(diver.P.x+(Math.random()-.5)*diver.U*diver.size*.3,diver.P.y-diver.U*diver.size*.16,n,diver.U*diver.size*.2,.62+.5*diver.size)
        }
      }
      for(let i=bubbles.length-1;i>=0;i--){
        const b=bubbles[i]
        b.age+=dt
        if(b.age>b.life){bubbles.splice(i,1);continue}
        b.y-=b.v*(1+b.r*.05)*dt;b.x+=Math.sin(b.age*5+b.p)*11*dt
        const y=b.y-s
        if(y<-20||y>h+20)continue
        const n=b.age/b.life
        c.globalAlpha=.85*Math.min(1,b.age*6)*(1-n*n)
        const r=b.r*(1+.25*n)
        c.drawImage(pearl,b.x-r,y-r,r*2,r*2)
      }
      for(let i=grains.length-1;i>=0;i--){
        const g=grains[i];g.age+=dt
        if(g.age>g.life){grains.splice(i,1);continue}
        const slow=Math.exp(-2.6*dt);g.vx*=slow;g.vy=g.vy*slow+5*dt
        g.x+=g.vx*dt;g.y+=g.vy*dt
        const n=g.age/g.life,r=g.r*(1+1.3*n)
        c.globalAlpha=.3*Math.min(1,g.age*9)*(1-n)
        c.drawImage(dust,g.x-r,g.y-s-r*.5,r*2,r)
      }
      c.globalAlpha=1
    },
    // 발이 닿은 자리에서 모래가 낮게 퍼진다. 문서 좌표.
    sand(x,y,width){for(let i=0;i<46;i++){const side=i%2?1:-1,n=Math.random();grains.push({x:x+side*width*(.12+.2*n),y:y+(Math.random()-.5)*8,vx:side*width*(.25+.75*Math.random()),vy:-width*(.03+.13*Math.random()**2),r:6+Math.random()*17,age:0,life:1.1+Math.random()*1.3})}},
    clear(){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)}
  }
}
