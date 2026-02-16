import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';
import SectionReveal from './SectionReveal';

const feedback = [
    {
        quote: "Deepak's implementation of the streaming UI was flawless. His grasp of Jetpack Compose and Material 3 is well beyond his years.",
        author: "Tech Lead",
        role: "Open Source Contributor"
    },
    {
        quote: "One of the most promising Android developers I've mentored. His logic in handling complex Room database queries is impressive.",
        author: "Prof. Dr.Arjun U",
        role: "Department Head, PESITM"
    }
];

const Testimonials = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [-80, 80]);
    const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);
    const y3 = useTransform(scrollYProgress, [0, 1], [-40, 40]);
    const y4 = useTransform(scrollYProgress, [0, 1], [60, -60]);

    return (
        <section id="feedback" style={{ backgroundColor: '#000', color: '#fff', padding: '150px 5%' }}>
            <div className="container" ref={containerRef}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'flex-start' }}>
                    {/* Left: Dynamic Image Collage */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                        <motion.div
                            style={{ borderRadius: '24px', overflow: 'hidden', height: '300px', y: y1 }}
                        >
                            <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
                        </motion.div>
                        <motion.div
                            style={{ borderRadius: '24px', overflow: 'hidden', height: '350px', marginTop: '40px', y: y2 }}
                        >
                            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
                        </motion.div>
                        <motion.div
                            style={{ borderRadius: '24px', overflow: 'hidden', height: '380px', marginTop: '-40px', y: y3 }}
                        >
                            <img src="https://images.unsplash.com/photo-1581472723648-909f4851d4ae?q=80&w=2070&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.7 }} />
                        </motion.div>
                        <motion.div
                            style={{ borderRadius: '24px', overflow: 'hidden', height: '320px', y: y4 }}
                        >
                            <img src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
                        </motion.div>
                    </div>

                    {/* Right: Clean Testimonials List */}
                    <div style={{ paddingTop: '50px' }}>
                        <Quote size={60} color="var(--primary-accent)" style={{ marginBottom: '60px', opacity: 0.5 }} />

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
                            {feedback.map((f, i) => (
                                <SectionReveal key={i}>
                                    <motion.div>
                                        <p style={{
                                            fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                                            fontStyle: 'italic',
                                            marginBottom: '32px',
                                            lineHeight: '1.5',
                                            fontWeight: 400,
                                            color: '#e0e0e0'
                                        }}>
                                            "{f.quote}"
                                        </p>
                                        <div style={{ borderLeft: '2px solid var(--primary-accent)', paddingLeft: '20px' }}>
                                            <h4 style={{ fontSize: '1.2rem', color: 'var(--primary-accent)', marginBottom: '4px' }}>{f.author}</h4>
                                            <p style={{ fontSize: '0.9rem', opacity: 0.6, letterSpacing: '1px' }}>{f.role}</p>
                                        </div>
                                    </motion.div>
                                </SectionReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
