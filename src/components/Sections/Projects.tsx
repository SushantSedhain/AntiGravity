
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { config } from '../../data/config';

export default function Projects() {
    return (
        <section className="min-h-screen py-20">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-display font-bold mb-16 text-gradient inline-block"
            >
                Selected Works
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {config.projects.map((project: { id: number; title: string; description: string; tech: string[]; link: string }, index: number) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                        className="glass-panel p-8 rounded-2xl hover:border-neon-purple/50 transition-all duration-500 group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-2xl font-bold group-hover:text-neon-purple transition-colors">{project.title}</h3>
                                <a href={project.link} target="_blank" rel="noreferrer" className="text-white/50 hover:text-white transition-colors">
                                    <ExternalLink size={20} />
                                </a>
                            </div>

                            <p className="text-gray-400 mb-6 h-20 overflow-hidden">{project.description}</p>

                            <div className="flex gap-2 flex-wrap">
                                {project.tech.map((t: string) => (
                                    <span key={t} className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 text-neon-blue/80">
                                        {t}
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
