import { motion } from 'framer-motion';
import { config } from '../../data/config';
import ScrambleText from '../UI/ScrambleText';

export default function Hero() {
    return (
        <section className="min-h-[80vh] flex flex-col justify-center relative">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
            >
                <ScrambleText
                    text={config.profile.name}
                    as="h1"
                    className="text-7xl md:text-9xl font-display font-bold mb-6 tracking-tight text-ink-900"
                />
            </motion.div>

            <motion.p
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-xl md:text-2xl text-accent font-medium tracking-wide mb-8"
            >
                {config.profile.role}
            </motion.p>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="max-w-2xl text-lg text-ink-700 leading-relaxed"
            >
                {config.profile.bio}
            </motion.p>
        </section>
    );
}
