import { motion } from 'framer-motion';
import { Smartphone } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
    const [active, setActive] = useState('Home');

    const navItems = [
        { label: 'Home', href: 'home' },
        { label: 'Projects', href: 'portfolio' },
        { label: 'About', href: 'about' },
        { label: 'Skills', href: 'pricing' },
    ];

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px', // Detects section when it's mostly in view
            threshold: 0
        };

        const observerCallback = (entries: IntersectionObserverEntry[]) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    const item = navItems.find(item => item.href === id);
                    if (item) setActive(item.label);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // Observe all sections
        navItems.forEach(item => {
            const element = document.getElementById(item.href);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const handleNavClick = (e: React.MouseEvent, href: string, label: string) => {
        e.preventDefault();
        const element = document.getElementById(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActive(label);
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, x: '-50%', opacity: 0 }}
            animate={{ y: 20, x: '-50%', opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            style={{
                position: 'fixed',
                top: 0,
                left: '50%',
                zIndex: 1000,
                width: 'auto',
            }}
        >
            <div className="glass" style={{
                padding: '10px 30px',
                borderRadius: '100px',
                display: 'flex',
                alignItems: 'center',
                gap: '30px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Smartphone size={20} color="var(--primary-accent)" />
                    <span style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '1px' }}>DEEPAK</span>
                </div>

                <div style={{ display: 'flex', gap: '24px' }}>
                    {navItems.map((item) => (
                        <motion.a
                            key={item.label}
                            href={`#${item.href}`}
                            onClick={(e) => handleNavClick(e, item.href, item.label)}
                            whileHover={{ color: 'var(--primary-accent)' }}
                            style={{
                                fontSize: '0.95rem',
                                fontWeight: 700,
                                color: active === item.label ? 'var(--primary-accent)' : 'rgba(0,0,0,0.5)',
                                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                                position: 'relative',
                                cursor: 'pointer'
                            }}
                        >
                            {item.label}
                        </motion.a>
                    ))}
                </div>

                <motion.button
                    whileHover={{ scale: 1.05, background: 'var(--text-primary)', color: 'white' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        background: 'var(--primary-accent)',
                        color: 'white',
                        padding: '10px 24px',
                        borderRadius: '100px',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        transition: 'all 0.3s ease'
                    }}
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                    Let's talk
                </motion.button>
            </div>
        </motion.nav>
    );
};

export default Navbar;
