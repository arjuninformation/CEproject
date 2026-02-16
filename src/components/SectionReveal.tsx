import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
    children: ReactNode;
    width?: "fit-content" | "100%";
}

export const SectionReveal = ({ children, width = "100%" }: Props) => {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 100, scale: 0.95 },
                visible: { opacity: 1, y: 0, scale: 1 },
            }}
            initial="hidden"
            whileInView="visible"
            transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true, amount: 0.2 }}
            style={{ position: "relative", width }}
        >
            {children}
        </motion.div>
    );
};

export default SectionReveal;
