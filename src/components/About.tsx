import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Camera, MapPin, Zap, Coffee, Award } from 'lucide-react';
import SectionReveal from './SectionReveal';

const About = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const imageY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
    const statsY = useTransform(scrollYProgress, [0, 1], [40, -40]);

    const stats = [
        { icon: <Camera />, label: 'Apps Built', value: '15+' },
        { icon: <Zap />, label: 'Kotlin Projects', value: '45+' },
        { icon: <Award />, label: 'Hackathons', value: '05' },
    ];

    const categories = [
        { icon: <MapPin />, title: 'College', desc: 'PESITM, Shivamogga' },
        { icon: <Camera />, title: 'Branch', desc: 'B.E Computer Science' },
        { icon: <Coffee />, title: 'Focus', desc: 'Android Architecture' },
        { icon: <Zap />, title: 'Stack', desc: 'Kotlin & Jetpack Compose' },
    ];

    return (
        <section id="about" style={{ backgroundColor: 'var(--bg-light)', padding: '120px 5%' }}>
            <div className="container" ref={containerRef}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'center' }}>
                    <SectionReveal>
                        <div>
                            <h2 style={{ fontSize: '3.5rem', marginBottom: '30px' }}>
                                Engineering <span className="italic-serif">Seamless</span> <br />
                                Mobile Experiences.
                            </h2>
                            <p className="secondary-text" style={{ marginBottom: '40px' }}>
                                I'm Deepak, a B.Tech Computer Science student at PESITM, Shivamogga. I specialize in building high-performance Android applications with a focus on modern architecture and clean code.
                                <br /><br />
                                My passion lies in Kotlin and Jetpack Compose, pushing the boundaries of what's possible in mobile development. I'm dedicated to creating intuitive user interfaces and robust backend integrations.
                            </p>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                                {categories.map((cat, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        style={{ display: 'flex', gap: '15px' }}
                                    >
                                        <div style={{ color: 'var(--primary-accent)' }}>{cat.icon}</div>
                                        <div>
                                            <h4 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{cat.title}</h4>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{cat.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </SectionReveal>

                    <div style={{ position: 'relative' }}>
                        <motion.div
                            style={{
                                borderRadius: 'var(--border-radius)',
                                overflow: 'hidden',
                                aspectRatio: '4/5',
                                boxShadow: '0 20px 60px rgba(0,0,0,0.1)',
                                y: imageY
                            }}
                        >
                            <img
                                src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop"
                                alt="Deepak"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        </motion.div>

                        <motion.div style={{
                            position: 'absolute',
                            bottom: '-40px',
                            left: '-40px',
                            background: 'white',
                            padding: '30px',
                            borderRadius: 'var(--border-radius)',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                            display: 'flex',
                            gap: '40px',
                            y: statsY,
                            zIndex: 2
                        }}>
                            {stats.map((stat, i) => (
                                <div key={i} style={{ textAlign: 'center' }}>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '8px' }}>{stat.label}</p>
                                    <h3 style={{ fontSize: '1.8rem', color: 'var(--primary-accent)' }}>{stat.value}</h3>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
