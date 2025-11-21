import { motion } from 'framer-motion';
import { config } from '../../data/config';
import ScrambleText from '../UI/ScrambleText';

export default function Experience() {
    return (
        <section className="py-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <ScrambleText
                    text="Professional Experience"
                    as="h2"
                    className="text-4xl font-display font-bold mb-20 text-ink-900"
                />
            </motion.div>

            <div className="space-y-12">
                {config.experience.map((job, index) => (
                    <motion.div
                        key={job.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="border-l-2 border-canvas-200 pl-8 relative"
                    >
                        <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-accent border-4 border-white" />

                        <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-ink-900">{job.role}</h3>
                                <p className="text-accent font-medium text-lg">{job.company}</p>
                            </div>
                            <span className="mt-2 md:mt-0 text-sm text-ink-400 font-medium uppercase tracking-wider">
                                {job.duration}
                            </span>
                        </div>

                        <ul className="space-y-3 mt-6">
                            {job.description.map((point, i) => (
                                <li key={i} className="text-ink-700 leading-relaxed">
                                    {point}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
