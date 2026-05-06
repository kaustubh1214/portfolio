import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiAcademicCap, HiBookOpen, HiLocationMarker } from 'react-icons/hi'

const educationData = [
    {
        id: 1,
        degree: 'Master of Computer Applications (MCA)',
        institution: 'S.P.I.T. College',
        location: 'Mumbai, India',
        period: 'Current',
        description: 'Pursuing advanced studies in computer applications with focus on software development, AI/ML, and system design.',
        color: 'from-violet-500 to-purple-600',
        glowColor: 'rgba(167, 139, 250, 0.1)',
        current: true,
    },
    {
        id: 2,
        degree: 'Bachelor of Commerce (B.Com)',
        institution: 'St. Gonsalo Garcia College',
        location: 'Mumbai, India',
        period: 'Completed',
        description: 'Strong foundation in commerce and business principles with additional focus on computer fundamentals.',
        color: 'from-cyan-500 to-blue-500',
        glowColor: 'rgba(34, 211, 238, 0.08)',
        current: false,
    },
    {
        id: 3,
        degree: 'Higher Secondary Certificate (HSC)',
        institution: 'New English School',
        location: 'Mumbai, India',
        period: 'Completed',
        description: 'Completed higher secondary education with focus on commerce stream.',
        color: 'from-pink-500 to-rose-500',
        glowColor: 'rgba(244, 114, 182, 0.08)',
        current: false,
    },
    {
        id: 4,
        degree: 'Secondary School Certificate (SSC)',
        institution: 'New English School',
        location: 'Mumbai, India',
        period: 'Completed',
        description: 'Completed secondary education with strong academic performance.',
        color: 'from-orange-500 to-amber-500',
        glowColor: 'rgba(251, 146, 60, 0.08)',
        current: false,
    },
]

const Education = () => {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
        },
    }

    return (
        <section id="education" className="relative overflow-hidden">
            {/* Chapter number */}
            <div className="chapter-number">06</div>

            <div className="container-custom">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                >
                    {/* Section Header */}
                    <motion.div variants={itemVariants} className="text-center mb-16">
                        <p className="text-sm uppercase tracking-[0.3em] text-slate-500 mb-4 font-medium">
                            Chapter VI — The Foundation
                        </p>
                        <h2 className="section-title gradient-text">Education</h2>
                        <p className="section-subtitle">
                            My academic journey that shaped my technical foundation
                        </p>
                    </motion.div>

                    {/* Timeline */}
                    <div className="max-w-4xl mx-auto relative">
                        {/* Central Timeline Line */}
                        <div className="absolute left-8 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-500/60 via-cyan-500/40 via-pink-500/40 to-orange-500/40" />

                        {/* Education Cards */}
                        <div className="space-y-12">
                            {educationData.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    variants={itemVariants}
                                    className={`relative flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                                        }`}
                                >
                                    {/* Timeline Dot */}
                                    <motion.div
                                        className={`absolute left-8 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br ${item.color} shadow-lg z-10`}
                                        initial={{ scale: 0 }}
                                        animate={isInView ? { scale: 1 } : { scale: 0 }}
                                        transition={{ delay: 0.5 + index * 0.15, type: 'spring' }}
                                        style={{ boxShadow: `0 0 20px ${item.glowColor}` }}
                                    >
                                        {item.current && (
                                            <motion.div
                                                className="absolute inset-0 rounded-full bg-violet-500"
                                                animate={{ scale: [1, 1.8, 1], opacity: [1, 0, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            />
                                        )}
                                    </motion.div>

                                    {/* Content */}
                                    <div className={`w-full lg:w-1/2 pl-20 lg:pl-0 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'
                                        }`}>
                                        <motion.div
                                            className="glass-card rounded-2xl p-6 hover-card"
                                            whileHover={{ scale: 1.02 }}
                                            style={{ boxShadow: `0 0 40px ${item.glowColor}` }}
                                        >
                                            {/* Current Badge */}
                                            {item.current && (
                                                <motion.div
                                                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-violet-500 to-purple-500 text-white text-xs font-semibold mb-3 shadow-lg shadow-violet-500/20"
                                                    initial={{ opacity: 0, y: -10 }}
                                                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                                                    transition={{ delay: 0.8 }}
                                                >
                                                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                                                    Currently Pursuing
                                                </motion.div>
                                            )}

                                            {/* Icon */}
                                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                                                {item.current ? (
                                                    <HiAcademicCap className="w-6 h-6 text-white" />
                                                ) : (
                                                    <HiBookOpen className="w-6 h-6 text-white" />
                                                )}
                                            </div>

                                            {/* Degree */}
                                            <h3 className="text-xl font-bold font-[Space_Grotesk] text-slate-200 mb-2">
                                                {item.degree}
                                            </h3>

                                            {/* Institution */}
                                            <p className="text-lg font-medium text-slate-400 mb-2">
                                                {item.institution}
                                            </p>

                                            {/* Location & Period */}
                                            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 mb-3">
                                                <span className="flex items-center gap-1">
                                                    <HiLocationMarker className="w-4 h-4" />
                                                    {item.location}
                                                </span>
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${item.current
                                                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                                                        : 'bg-white/5 text-slate-400 border border-white/5'
                                                    }`}>
                                                    {item.period}
                                                </span>
                                            </div>

                                            {/* Description */}
                                            <p className="text-sm text-slate-500 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Education
