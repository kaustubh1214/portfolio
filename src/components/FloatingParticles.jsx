import { useMemo } from 'react'

const FloatingParticles = () => {
    const particles = useMemo(() => {
        return Array.from({ length: 30 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            size: Math.random() * 3 + 1,
            duration: Math.random() * 20 + 15,
            delay: Math.random() * 15,
            opacity: Math.random() * 0.3 + 0.1,
            color: ['#a78bfa', '#22d3ee', '#f472b6', '#fb923c'][Math.floor(Math.random() * 4)],
        }))
    }, [])

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="particle"
                    style={{
                        left: p.left,
                        width: `${p.size}px`,
                        height: `${p.size}px`,
                        background: p.color,
                        opacity: p.opacity,
                        animationDuration: `${p.duration}s`,
                        animationDelay: `${p.delay}s`,
                        boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                    }}
                />
            ))}
        </div>
    )
}

export default FloatingParticles
