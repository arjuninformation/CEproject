import { useRef } from 'react';
import { motion, useScroll, useTransform, useVelocity, useSpring as useFramerSpring } from 'framer-motion';
import SectionReveal from './SectionReveal';

const projects = [
    {
        title: "FinTech Dashboard",
        category: "Kotlin / MVVM",
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1974&auto=format&fit=crop",
        size: "large"
    },
    {
        title: "E-Commerce Experience",
        category: "Jetpack Compose",
        image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=2070&auto=format&fit=crop",
        size: "small"
    },
    {
        title: "Smart Task Planner",
        category: "Room / Coroutines",
        image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=2064&auto=format&fit=crop",
        size: "small"
    },
    {
        title: "Streaming UI Kit",
        category: "Material Design 3",
        image: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=2070&auto=format&fit=crop",
        size: "large"
    }
];

const ProjectCard = ({ project, skew }: { project: typeof projects[0], skew: any }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

    return (
        <SectionReveal>
            <div
                ref={containerRef}
                style={{
                    position: 'relative',
                    height: project.size === 'large' ? '700px' : '500px',
                    borderRadius: 'var(--border-radius)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    marginTop: project.size === 'small' ? '100px' : '0',
                    willChange: 'transform'
                }}
            >
                <motion.div
                    style={{
                        width: '100%',
                        height: '140%',
                        position: 'absolute',
                        top: '-20%',
                        left: 0,
                        skewY: skew,
                        willChange: 'transform'
                    }}
                >
                    <motion.img
                        style={{
                            y,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                        }}
                        transition={{ duration: 0.6 }}
                        src={project.image}
                        alt={project.title}
                        whileHover={{ scale: 1.05 }}
                        loading="lazy"
                    />
                </motion.div>

                {/* Overlay Text */}
                <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    padding: '40px',
                    background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                    zIndex: 2,
                    color: 'white'
                }}>
                    <p style={{ fontSize: '0.9rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '8px' }}>
                        {project.category}
                    </p>
                    <h3 style={{ fontSize: '2rem', fontWeight: 700 }}>{project.title}</h3>
                </div>
            </div>
        </SectionReveal>
    );
};

const Portfolio = () => {
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const skew = useFramerSpring(useTransform(scrollVelocity, [-1000, 1000], [-3, 3]), {
        stiffness: 100,
        damping: 30
    });

    return (
        <section id="portfolio" style={{ backgroundColor: 'white', padding: '120px 5%' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '80px' }}>
                    <div>
                        <h2 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
                            Android <span className="italic-serif">Craft.</span>
                        </h2>
                        <p className="secondary-text">A selection of my recent mobile development projects.</p>
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '40px',
                }}>
                    {projects.map((project, i) => (
                        <ProjectCard key={i} project={project} skew={skew} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
