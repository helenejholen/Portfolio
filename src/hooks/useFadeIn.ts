import { useEffect } from 'react'

/** Legger til .visible på alle .fade-in-elementer når de scrolles inn i synsfeltet. */
export function useFadeIn() {
    useEffect(() => {
        const elementer = document.querySelectorAll<HTMLElement>('.fade-in')
        const reduserBevegelse = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        if (reduserBevegelse || !('IntersectionObserver' in window)) {
            elementer.forEach((el) => el.classList.add('visible'))
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible')
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 },
        )

        elementer.forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [])
}
