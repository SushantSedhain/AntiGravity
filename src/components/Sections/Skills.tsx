import { motion } from 'framer-motion';
import { config } from '../../data/config';
import ScrambleText from '../UI/ScrambleText';
import StatusGrid from '../UI/StatusGrid';

export default function Skills() {
    return (
        <section className="py-24 relative overflow-hidden">
            <StatusGrid />

            <motion.div
                className="relative z-10 mb-20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <div className="inline-block relative">
                    {/* Animated gradient border */}
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-white to-black bg-[length:200%_100%] animate-gradient-shift rounded-lg blur-sm opacity-75" />
                    {/* Content */}
                    <div className="relative bg-canvas-50 px-6 py-3 rounded-lg border-2 border-transparent">
                        <ScrambleText
                            text="Technical Skills"
                            as="h2"
                            className="text-4xl font-display font-bold text-ink-900"
                        />
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                {config.skills.map((skillGroup, index) => (
                    <motion.div
                        key={skillGroup.category}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="p-[2px] rounded-xl bg-gradient-to-r from-black via-white to-black bg-[length:200%_100%] animate-gradient-shift"
                    >
                        {/* Card content */}
                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow h-full">
                            <h3 className="text-xl font-bold mb-6 text-accent-dark">{skillGroup.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {skillGroup.items.map((item) => (
                                    <span key={item} className="text-sm px-3 py-1.5 rounded-md bg-canvas-100 text-ink-700 font-medium">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
