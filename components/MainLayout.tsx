'use client'
import Lenis from 'lenis'
import React, { useEffect } from 'react'

function easeOutQuint(x: number): number {
    return 1 - Math.pow(1 - x, 5)
}

const MainLayout = ({ children }: { children: React.ReactNode }) => {
    useEffect(() => {
        const lenis = new Lenis({
            autoRaf: true,
            smoothWheel: true,
            easing: easeOutQuint,
        })

        return () => {
            lenis.destroy()
        }
    }, [])

    return <div>{children}</div>
}

export default MainLayout