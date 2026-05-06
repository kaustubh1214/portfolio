import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { HiArrowDown, HiCode, HiSparkles, HiDownload } from 'react-icons/hi'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const Hero = () => {
    const sectionRef = useRef(null)
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start']
    })

    const yText = useTransform(scrollYProgress, [0, 1], [0, 200])
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.5,
            },
        },
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
        visible: {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
        },
    }

    return (
        <section id="home" ref={sectionRef} className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
            {/* Cinematic orbs */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(167, 139, 250, 0.08) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                }}
                animate={{
                    x: [0, 50, 0, -50, 0],
                    y: [0, -30, 0, 30, 0],
                }}
                transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(34, 211, 238, 0.06) 0%, transparent 70%)',
                    filter: 'blur(60px)',
                }}
                animate={{
                    x: [0, -40, 0, 40, 0],
                    y: [0, 40, 0, -40, 0],
                }}
                transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
                className="absolute top-1/2 left-1/2 w-[300px] h-[300px] rounded-full -translate-x-1/2 -translate-y-1/2"
                style={{
                    background: 'radial-gradient(circle, rgba(244, 114, 182, 0.05) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                }}
                animate={{
                    scale: [1, 1.3, 1],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            />

            <motion.div style={{ y: yText, opacity, scale }} className="container-custom relative z-10">
                <motion.div
                    className="text-center max-w-5xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Cinematic opening line */}
                    <motion.p
                        variants={itemVariants}
                        className="text-sm md:text-base uppercase tracking-[0.3em] text-slate-500 mb-8 font-medium"
                    >
                        Chapter I — The Beginning
                    </motion.p>

                    {/* Badge */}
                    <motion.div
                        variants={itemVariants}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card mb-8"
                    >
                        <HiSparkles className="w-5 h-5 text-violet-400" />
                        <span className="text-sm font-medium text-slate-400">
                            Available for exciting opportunities
                        </span>
                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    </motion.div>

                    {/* Main Heading */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-5xl md:text-7xl lg:text-8xl font-bold font-[Space_Grotesk] mb-6 leading-tight"
                    >
                        <span className="text-slate-300">Hi, I'm </span>
                        <span className="text-shimmer">Kaustubh</span>
                        <br />
                        <span className="text-slate-400">Shinde</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap items-center justify-center gap-3 mb-8"
                    >
                        <span className="px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 font-medium text-sm">
                            <HiCode className="inline w-4 h-4 mr-2" />
                            Full-Stack Developer
                        </span>
                        <span className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-medium text-sm">
                            <HiSparkles className="inline w-4 h-4 mr-2" />
                            AI Builder
                        </span>
                        <span className="px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-300 font-medium text-sm">
                            Product-Focused
                        </span>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        variants={itemVariants}
                        className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                    >
                        MCA student at S.P.I.T. College with <span className="font-semibold text-violet-400">2+ years</span> of
                        experience building production-ready applications. I craft elegant solutions using{' '}
                        <span className="font-semibold text-cyan-400">MERN Stack, FastAPI, and AI technologies</span>.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        variants={itemVariants}
                        className="flex flex-wrap items-center justify-center gap-4 mb-12"
                    >
                        <motion.a
                            href="#projects"
                            className="gradient-btn flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            View My Work
                            <HiArrowDown className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                            href="#contact"
                            className="px-8 py-4 rounded-full font-semibold glass-card text-slate-300 hover:text-white transition-all duration-300"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get In Touch
                        </motion.a>
                        <motion.a
                            href="/resume.pdf"
                            download="Kaustubh_Shinde_Resume.pdf"
                            className="px-8 py-4 rounded-full font-semibold glass-card text-slate-300 hover:text-white transition-all duration-300 flex items-center gap-2"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <HiDownload className="w-5 h-5" />
                            Download CV
                        </motion.a>
                    </motion.div>

                    {/* Social Links */}
                    <motion.div
                        variants={itemVariants}
                        className="flex items-center justify-center gap-4"
                    >
                        {[
                            { icon: FaGithub, href: 'https://github.com/kaustubhshinde', color: 'hover:text-violet-400' },
                            { icon: FaLinkedin, href: 'https://linkedin.com/in/kaustubhshinde', color: 'hover:text-cyan-400' },
                            { icon: FaTwitter, href: 'https://twitter.com/kaustubhshinde', color: 'hover:text-pink-400' },
                        ].map((social, i) => (
                            <motion.a
                                key={i}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`p-4 rounded-full glass-card text-slate-500 ${social.color} transition-all duration-300`}
                                whileHover={{ scale: 1.1, y: -5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <social.icon className="w-6 h-6" />
                            </motion.a>
                        ))}
                    </motion.div>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 }}
            >
                <motion.div
                    className="flex flex-col items-center gap-3 text-slate-500"
                    animate={{ y: [0, 12, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <span className="text-xs uppercase tracking-[0.25em]">Scroll to explore</span>
                    <div className="w-6 h-10 rounded-full border-2 border-slate-600 flex justify-center pt-2">
                        <motion.div
                            className="w-1.5 h-1.5 rounded-full bg-violet-400"
                            animate={{ y: [0, 16, 0], opacity: [1, 0.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    )
}

export default Hero
