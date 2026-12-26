// 다시 온 사람을 알아보는 기억. 이 기기의 브라우저에만 두고 어디로도 보내지 않는다.
// 남기는 것은 마지막으로 온 시각과 바닥까지 가 봤는지, 둘뿐이다.
const KEY='octabyss:met',APART=30*60*1000
export function recall(){
  // 확인할 때: ?again 은 다시 온 사람, ?again=floor 는 바닥까지 가 본 사람.
  const shown=new URLSearchParams(location.search).get('again')
  let past
  try{past=JSON.parse(localStorage.getItem(KEY))}catch{}
  const save=change=>{try{localStorage.setItem(KEY,JSON.stringify(past={...past,...change}))}catch{}}
  const known=typeof past?.last==='number'
  // 새로고침이나 잠깐 다녀온 것은 다시 온 것으로 치지 않는다.
  const again=shown!==null||known&&Date.now()-past.last>APART,floor=shown==='floor'||shown===null&&!!past?.floor
  save({last:Date.now()})
  return {again,floor,reached(){if(!past?.floor)save({floor:true})}}
}
