import { useEffect, useState } from 'react'

// A section is "active" while it crosses the middle line of the viewport.
export function useActiveChapter() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id === 'top' ? '' : e.target.id)),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    document.querySelectorAll('#top, [data-chapter]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}
