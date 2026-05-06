import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const StoryDivider = ({ text }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <div ref={ref} className="section-divider py-16">
            <div className="relative flex flex-col items-center justify-center">
                {/* Vertical line above */}
                <motion.div
                    className="w-px h-16 bg-gradient-to-b from-transparent to-violet-500/40"
                    initial={{ scaleY: 0 }}
                    animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ transformOrigin: 'top' }}
                />

                {/* Glowing dot */}
                <motion.div
                    className="my-4 relative"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.5, delay: 0.3, type: 'spring' }}
                >
                    <div className="w-3 h-3 rounded-full bg-violet-400 shadow-lg" style={{ boxShadow: '0 0 20px rgba(167, 139, 250, 0.6)' }} />
                    <motion.div
                        className="absolute inset-0 rounded-full bg-violet-400"
                        animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                </motion.div>

                {/* Story text */}
                <motion.p
                    className="text-center text-sm md:text-base text-slate-500 italic max-w-md mx-auto px-6 my-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif" }}
                >
                    "{text}"
                </motion.p>

                {/* Vertical line below */}
                <motion.div
                    className="w-px h-16 bg-gradient-to-b from-violet-500/40 to-transparent"
                    initial={{ scaleY: 0 }}
                    animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    style={{ transformOrigin: 'top' }}
                />
            </div>
        </div>
    )
}

export default StoryDivider
