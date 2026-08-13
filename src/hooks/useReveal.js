import { useEffect } from 'react'

// Attaches an IntersectionObserver to every .reveal element and
// adds the .visible class once it scrolls into view.
export default function useReveal(deps = []) {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    reveals.forEach((r) => obs.observe(r))
    return () => obs.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
