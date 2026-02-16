import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Check } from 'lucide-react';
import SectionReveal from './SectionReveal';

const tiers = [
    {
        name: 'Android Development',
        price: 'Advanced',
        desc: 'Core mobile development with modern standards.',
        features: ['Kotlin & Java', 'Jetpack Compose & XML', 'MVVM Architecture', 'Coroutines & Flow', 'Room & Retrofit'],
        parallax: -30
    },
    {
        name: 'Backend & Database',
        price: 'Solid',
        desc: 'Scalable data management and integration.',
        features: ['REST API Integration', 'JSON Parsing (Gson)', 'PostgreSQL Queries', 'Database Modeling', 'API Security'],
        featured: true,
        parallax: 30
    },
    {
        name: 'Tools & Platforms',
        price: 'Mastery',
        desc: 'Professional development environment.',
        features: ['Android Studio SDK', 'Git & GitHub vcs', 'CI/CD Pipelines (Basics)', 'Material Design 3', 'App Store Deployment'],
        parallax: -30
    }
];

const PricingCard = ({ tier }: { tier: typeof tiers[0] }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [tier.parallax || 0, -(tier.parallax || 0)]);

    return (
        <SectionReveal>
            <motion.div
                ref={cardRef}
                style={{ y, willChange: 'transform' }}
            >
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    style={{
                        background: tier.featured ? 'var(--bg-dark)' : 'white',
                        color: tier.featured ? 'white' : 'black',
                        padding: '50px 40px',
                        borderRadius: 'var(--border-radius)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                        display: 'flex',
                        flexDirection: 'column',
                        border: tier.featured ? 'none' : '1px solid #eee',
                        height: '100%',
                    }}
                >
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{tier.name}</h3>
                    <div style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '20px' }}>
                        {tier.price}
                    </div>
                    <p style={{ marginBottom: '40px', opacity: 0.7 }}>{tier.desc}</p>

                    <div style={{ flex: 1, marginBottom: '40px' }}>
                        {tier.features.map((f, j) => (
                            <div key={j} style={{ display: 'flex', gap: '12px', marginBottom: '15px', alignItems: 'center' }}>
                                <Check size={18} color="var(--primary-accent)" />
                                <span style={{ fontSize: '1rem', opacity: 0.9 }}>{f}</span>
                            </div>
                        ))}
                    </div>

                    <button style={{
                        width: '100%',
                        padding: '16px',
                        borderRadius: '100px',
                        background: tier.featured ? 'var(--primary-accent)' : '#f0f0f0',
                        color: tier.featured ? 'white' : 'black',
                        fontWeight: 700,
                        transition: 'all 0.3s ease',
                    }}
                        onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Explore Stack
                    </button>
                </motion.div>
            </motion.div>
        </SectionReveal>
    );
};

const Pricing = () => {
    return (
        <section id="pricing" style={{ backgroundColor: '#fcfcfc', padding: '120px 5%' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
                        Professional <span className="italic-serif">Tech Stack</span>
                    </h2>
                    <p className="secondary-text">Current expertise and technical specializations.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '30px' }}>
                    {tiers.map((tier, i) => (
                        <PricingCard key={i} tier={tier} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
