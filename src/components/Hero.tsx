import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    const bgY = useTransform(scrollY, [0, 500], [0, 150]);
    const bgScale = useTransform(scrollY, [0, 500], [1, 1.2]);
    const textY = useTransform(scrollY, [0, 500], [0, -100]);

    const titleParts = ["I'M DEEPAK.", "ANDROID DEV", "& APP BUILDER."];

    return (
        <section id="home" style={{
            position: 'relative',
            height: '100vh',
            overflow: 'hidden',
            padding: 0,
            background: '#0a0a0a'
        }}>
            {/* Background Image Container */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '120%',
                    zIndex: 0,
                    y: bgY,
                    scale: bgScale
                }}
            >
                {/* Visual Overlays for contrast */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.8) 100%)',
                    zIndex: 1
                }} />

                <motion.img
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
                    alt=""
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        filter: 'brightness(0.6)'
                    }}
                />
            </motion.div>

            <div className="container" style={{
                position: 'relative',
                zIndex: 2,
                color: 'white',
                padding: '0 5%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
            }}>
                <motion.div style={{ y: textY }}>
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        style={{
                            fontSize: '1.2rem',
                            fontWeight: 600,
                            marginBottom: '24px',
                            letterSpacing: '5px',
                            textTransform: 'uppercase',
                            color: '#BC8A5F',
                            textShadow: '0 2px 20px rgba(0,0,0,0.5)'
                        }}
                    >
                        Based in Shivamogga, India
                    </motion.p>

                    <h1 style={{
                        fontSize: 'clamp(3.5rem, 12vw, 8rem)',
                        fontWeight: 900,
                        lineHeight: 0.85,
                        textShadow: '0 10px 40px rgba(0,0,0,0.6)',
                        margin: 0
                    }}>
                        {titleParts.map((part, i) => (
                            <div key={i} style={{ overflow: 'hidden', display: 'block', marginBottom: '10px' }}>
                                <motion.span
                                    initial={{ y: "100%" }}
                                    animate={{ y: 0 }}
                                    transition={{
                                        duration: 1,
                                        delay: 0.8 + (i * 0.15),
                                        ease: [0.16, 1, 0.3, 1]
                                    }}
                                    className={i === 1 ? "italic-serif" : ""}
                                    style={{ display: 'inline-block' }}
                                >
                                    {part}
                                </motion.span>
                            </div>
                        ))}
                    </h1>

                    <div style={{ marginTop: '60px', display: 'flex', gap: '24px' }}>
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.6 }}
                            whileHover={{ scale: 1.05, background: '#BC8A5F', color: 'white' }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                background: 'white',
                                color: 'black',
                                padding: '22px 54px',
                                borderRadius: '100px',
                                fontSize: '1rem',
                                fontWeight: 700,
                                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                border: 'none'
                            }}
                            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            View Projects
                        </motion.button>
                        <motion.button
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.8 }}
                            whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.25)' }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                background: 'rgba(255,255,255,0.1)',
                                color: 'white',
                                padding: '22px 54px',
                                borderRadius: '100px',
                                fontSize: '1rem',
                                fontWeight: 700,
                                backdropFilter: 'blur(15px)',
                                border: '1px solid rgba(255,255,255,0.3)',
                                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                            }}
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                            Get in touch
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: 2.2, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '50px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '15px',
                    fontSize: '0.75rem',
                    letterSpacing: '3px',
                    zIndex: 2
                }}
            >
                <span style={{ opacity: 0.6 }}>SCROLL</span>
                <div style={{
                    width: '1px',
                    height: '60px',
                    background: 'rgba(255,255,255,0.2)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <motion.div
                        animate={{ y: ['-100%', '100%'] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '50%',
                            background: 'white'
                        }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
