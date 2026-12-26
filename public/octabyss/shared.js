const root = document.documentElement
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const motion = document.querySelector('[data-motion]')
const setMotion = still => {
  root.toggleAttribute('data-still', still)
  root.toggleAttribute('data-move', !still && reduced.matches)
  if (motion) {
    const name = still ? '움직임 켜기' : '움직임 멈추기'
    motion.title = name
    motion.setAttribute('aria-label', name)
  }
  document.dispatchEvent(new Event('motionchange'))
}
setMotion(reduced.matches)
reduced.addEventListener('change', () => setMotion(reduced.matches))
motion?.addEventListener('click', () => setMotion(!root.hasAttribute('data-still')))

const sound = document.querySelector('[data-audio]')
if (sound) {
  const audio = document.querySelector('audio')
  const label = document.querySelector('.audio-state')
  audio.volume = .38
  const sync = () => {
    const name = audio.paused ? '바닷소리 켜기' : '바닷소리 끄기'
    sound.toggleAttribute('data-audible', !audio.paused)
    sound.title = name
    sound.setAttribute('aria-label', name)
  }
  sound.addEventListener('click', async () => {
    label.textContent = ''
    if (!audio.paused) return audio.pause()
    try { await audio.play() }
    catch (error) {
      if (error.name !== 'AbortError') label.textContent = '바닷소리를 재생할 수 없어요.'
    }
  })
  audio.addEventListener('play', sync)
  audio.addEventListener('pause', sync)
  document.addEventListener('visibilitychange', () => { if (document.hidden) audio.pause() })
  window.addEventListener('pagehide', () => audio.pause())
}
const viewer = document.querySelector('#viewer')
if (viewer) {
  const picture = viewer.querySelector('img')
  for (const btn of document.querySelectorAll('[data-screen]')) {
    btn.setAttribute('aria-haspopup', 'dialog')
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img')
      picture.src = img.src
      picture.alt = img.alt
      viewer.querySelector('h2').textContent = btn.dataset.title
      viewer.querySelector('p').textContent = btn.dataset.note
      viewer.showModal()
    })
  }
  viewer.querySelector('button').addEventListener('click', () => viewer.close())
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return
    const box = viewer.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) viewer.close()
  })
}
