import { motion } from 'framer-motion';
import { config } from '../../data/config';

export default function Contact() {
    return (
        <section className="min-h-[50vh] flex flex-col justify-center items-center text-center py-20">
            <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="text-5xl md:text-7xl font-display font-bold mb-8 text-ink-900"
            >
                Let's Create <br />
                <span className="text-accent">Something Extraordinary</span>
            </motion.h2>

            <motion.a
                href={config.profile.social.email}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="px-10 py-5 rounded-full bg-ink-900 text-white font-bold text-lg hover:bg-accent transition-colors duration-300 shadow-lg hover:shadow-xl"
            >
                Get in Touch
            </motion.a>
        </section>
    );
}
