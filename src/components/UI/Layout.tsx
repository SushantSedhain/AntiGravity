import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, X } from 'lucide-react';
import { config } from '../../data/config';
import StatusIndicator from './StatusIndicator';
import ScrollProgress from './ScrollProgress';
import PacketTrail from './PacketTrail';

interface LayoutProps {
    children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const [showEmailModal, setShowEmailModal] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = () => {
        const email = config.profile.social.email.replace('mailto:', '');
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative min-h-screen z-10">
            <PacketTrail />
            <ScrollProgress />
            <nav className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center z-50 bg-canvas-50/95 transition-colors duration-300">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-3"
                >
                    <span className="text-2xl font-display font-bold tracking-tight text-ink-900">
                        {config.profile.name}
                    </span>
                    <StatusIndicator />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-6 text-ink-400"
                >
                    <a href={config.profile.social.github} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                        <Github size={20} />
                    </a>
                    <a
                        href="https://www.credly.com/users/sushant-sedhain"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent transition-colors"
                        aria-label="Credly"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10zm-1-17v10l8.5-5L11 5z" />
                        </svg>
                    </a>
                    <a href={config.profile.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent transition-colors">
                        <Linkedin size={20} />
                    </a>
                    <button onClick={() => setShowEmailModal(true)} className="hover:text-accent transition-colors">
                        <Mail size={20} />
                    </button>
                </motion.div>
            </nav>

            <main className="container mx-auto px-6 py-32">
                {children}
            </main>

            {/* Email Modal */}
            <AnimatePresence>
                {showEmailModal && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowEmailModal(false)}
                            className="fixed inset-0 bg-black/50 z-[100] backdrop-blur-sm"
                        />

                        {/* Modal */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: -20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: -20 }}
                            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-full max-w-md"
                        >
                            <div className="bg-white rounded-lg shadow-2xl border border-ink-200 overflow-hidden">
                                {/* Title Bar */}
                                <div className="bg-ink-50 px-4 py-3 flex items-center justify-between border-b border-ink-200">
                                    <div className="flex items-center gap-2">
                                        <Mail size={16} className="text-ink-600" />
                                        <span className="font-medium text-ink-900">Contact Email</span>
                                    </div>
                                    <button
                                        onClick={() => setShowEmailModal(false)}
                                        className="hover:bg-red-500 hover:text-white transition-colors p-1 rounded"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <p className="text-ink-600 mb-3">You can reach me at:</p>
                                    <button
                                        onClick={handleCopyEmail}
                                        className="text-accent-main text-lg font-medium hover:underline break-all cursor-pointer transition-all"
                                    >
                                        {copied ? '✓ Copied!' : config.profile.social.email.replace('mailto:', '')}
                                    </button>
                                    {!copied && (
                                        <p className="text-ink-400 text-xs mt-2">Click to copy to clipboard</p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}
