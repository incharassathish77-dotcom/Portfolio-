import { useEffect, useState } from 'react'

export default function useScrollProgress() {
  const [state, setState] = useState({ progress: 0, scrolled: false, pastHero: false })

  useEffect(() => {
    let raf = 0
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setState({
        progress: max > 0 ? Math.min(window.scrollY / max, 1) : 0,
        scrolled: window.scrollY > 24,
        pastHero: window.scrollY > (document.getElementById('home')?.offsetHeight ?? window.innerHeight) * 0.6,
      })
    }
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return state
}
