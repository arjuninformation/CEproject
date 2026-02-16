import { motion } from 'framer-motion';
import { Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contact" style={{ backgroundColor: '#fff', padding: '150px 5% 50px' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h2 style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', marginBottom: '60px' }}>
                    Let's build <br />
                    <span className="italic-serif">together.</span>
                </h2>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        background: 'var(--primary-accent)',
                        color: 'white',
                        padding: '24px 60px',
                        borderRadius: '100px',
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        marginBottom: '100px',
                    }}
                >
                    Get in touch
                </motion.button>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    paddingTop: '50px',
                    borderTop: '1px solid #eee',
                }}>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <Instagram size={24} />
                        <Twitter size={24} />
                        <Linkedin size={24} />
                        <Mail size={24} />
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <p style={{ fontWeight: 700, fontSize: '1.2rem', marginBottom: '10px' }}>DEEPAK</p>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            © 2024 Deepak Portfolio. Built with passion for Mobile Dev.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
