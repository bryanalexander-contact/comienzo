"use client"

import { useEffect, useRef, useCallback } from "react"

export function useInViewAnimate() {
  const ref = useRef<HTMLDivElement>(null)

  const applyAnimation = useCallback(() => {
    if (!ref.current) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement

            // Respect prefers-reduced-motion
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

            if (!prefersReducedMotion) {
              // Add animation class
              element.classList.add("animate-in")

              // Stagger children if they have data-stagger attribute
              const children = element.querySelectorAll("[data-stagger]")
              children.forEach((child, index) => {
                const delay = index * 100
                ;(child as HTMLElement).style.animationDelay = `${delay}ms`
                ;(child as HTMLElement).classList.add("animate-in")
              })
            }

            observer.unobserve(element)
          }
        })
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    applyAnimation()
  }, [applyAnimation])

  return ref
}
