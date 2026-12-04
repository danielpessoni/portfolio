import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'article'
}

/**
 * Progressive GPU-composited scroll-reveal wrapper using IntersectionObserver.
 * Respects prefers-reduced-motion by rendering visible immediately.
 */
export default function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    return typeof IntersectionObserver === 'undefined'
  })

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  const Tag = as
  const style = delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined

  return (
    <Tag
      ref={ref}
      className={`reveal-block ${visible ? 'is-revealed' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </Tag>
  )
}
