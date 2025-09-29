'use client'
import { motion, useAnimation, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'

type VariantType =
    | 'fade-up'
    | 'zoom-in'
    | 'slide-left'
    | 'slide-right'
    | 'blur-in'
    | 'flip-in'

interface AnimationVariant {
    initial: {
        opacity?: number
        y?: number
        x?: number
        scale?: number
        filter?: string
        rotateX?: number
    }
    animate: {
        opacity?: number
        y?: number
        x?: number
        scale?: number
        filter?: string
        rotateX?: number
    }
}

const variantsMap: Record<VariantType, AnimationVariant> = {
    'fade-up': {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0 },
    },
    'zoom-in': {
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
    },
    'slide-left': {
        initial: { opacity: 0, x: 40 }, // Reduced x translation
        animate: { opacity: 1, x: 0 },
    },
    'slide-right': {
        initial: { opacity: 0, x: -40 }, // Reduced x translation
        animate: { opacity: 1, x: 0 },
    },
    'blur-in': {
        initial: { opacity: 0, filter: 'blur(12px)' },
        animate: { opacity: 1, filter: 'blur(0px)' },
    },
    'flip-in': {
        initial: { opacity: 0, rotateX: -90 },
        animate: { opacity: 1, rotateX: 0 },
    },
}

const AnimatedScrollReveal = ({
    children,
    delay = 0.2,
    variant = 'fade-up',
}: {
    children: React.ReactNode
    delay?: number
    variant?: VariantType
}) => {
    const ref = useRef(null)
    const inView = useInView(ref, { margin: '-15% 0px -15% 0px' })
    const controls = useAnimation()

    const { initial, animate } = variantsMap[variant]

    useEffect(() => {
        if (inView) {
            controls.start({
                ...animate,
                transition: {
                    duration: 1,
                    delay,
                    ease: [0.22, 1, 0.36, 1],
                },
            })
        } else {
            controls.start({
                ...initial,
                transition: {
                    duration: 0.5,
                    ease: 'easeInOut',
                },
            })
        }
    }, [inView, controls, delay, initial, animate])

    return (
        <motion.div
            ref={ref}
            initial={initial}
            animate={controls}
            style={{
                maxWidth: '100%',
                overflowX: 'hidden',
                perspective: variant === 'flip-in' ? 1000 : undefined,
            }}
        >
            {children}
        </motion.div>
    )
}

export default AnimatedScrollReveal