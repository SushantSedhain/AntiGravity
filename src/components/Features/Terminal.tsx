import { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import { config } from '../../data/config';

interface Command {
    input: string;
    output: React.ReactNode;
}

export default function Terminal() {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<Command[]>([
        {
            input: 'help',
            output: (
                <div>
                    <div>Welcome to the interactive portfolio terminal.</div>
                    <div className="mt-1">Available commands: <span className="text-accent-main">help</span>, <span className="text-accent-main">whoami</span>, <span className="text-accent-main">skills</span>, <span className="text-accent-main">contact</span>, <span className="text-accent-main">linkedin</span>, <span className="text-accent-main">github</span>, <span className="text-accent-main">clear</span></div>
                    <div className="mt-1 text-ink-600">Try typing 'skills' to see my technical expertise.</div>
                </div>
            )
        }
    ]);
    const [suggestion, setSuggestion] = useState('');
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const commands = ['help', 'whoami', 'skills', 'contact', 'clear', 'linkedin', 'github', 'date', 'sudo', 'echo'];

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [history]);

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // Update suggestion as user types
    useEffect(() => {
        if (input) {
            const match = commands.find(cmd => cmd.startsWith(input.toLowerCase()) && cmd !== input.toLowerCase());
            setSuggestion(match || '');
        } else {
            setSuggestion('');
        }
    }, [input]);

    const handleCommand = (e: React.FormEvent) => {
        e.preventDefault();
        const cmd = input.trim().toLowerCase();
        let output: React.ReactNode = '';

        switch (cmd) {
            case 'help':
                output = (
                    <div>
                        <div>Available commands:</div>
                        <div className="grid grid-cols-2 gap-2 mt-1 max-w-xs">
                            <div><span className="text-accent-main">whoami</span> - About me</div>
                            <div><span className="text-accent-main">skills</span> - Tech stack</div>
                            <div><span className="text-accent-main">contact</span> - Get in touch</div>
                            <div><span className="text-accent-main">linkedin</span> - Open LinkedIn</div>
                            <div><span className="text-accent-main">github</span> - Open GitHub</div>
                            <div><span className="text-accent-main">date</span> - Show date</div>
                            <div><span className="text-accent-main">echo [text]</span> - Echo text</div>
                            <div><span className="text-accent-main">clear</span> - Clear screen</div>
                        </div>
                    </div>
                );
                break;
            case 'whoami':
                output = config.profile.bio;
                break;
            case 'skills':
                output = (
                    <div className="space-y-3 mt-2">
                        {config.skills.map(skillGroup => (
                            <div key={skillGroup.category}>
                                <div className="text-accent-main font-bold uppercase tracking-wider text-xs mb-1">{skillGroup.category}</div>
                                <div className="text-ink-900 pl-2 border-l-2 border-ink-200">
                                    {skillGroup.items.join(', ')}
                                </div>
                            </div>
                        ))}
                    </div>
                );
                break;
            case 'contact':
                output = (
                    <div className="flex flex-col gap-1 mt-1">
                        <div>Email: <a href={config.profile.social.email} className="text-accent-main hover:underline">{config.profile.social.email.replace('mailto:', '')}</a></div>
                        <div>GitHub: <a href={config.profile.social.github} target="_blank" rel="noreferrer" className="text-accent-main hover:underline">{config.profile.social.github}</a></div>
                        <div>LinkedIn: <a href={config.profile.social.linkedin} target="_blank" rel="noreferrer" className="text-accent-main hover:underline">{config.profile.social.linkedin}</a></div>
                    </div>
                );
                break;
            case 'linkedin':
                window.open(config.profile.social.linkedin, '_blank');
                output = 'Opening LinkedIn profile...';
                break;
            case 'github':
                window.open(config.profile.social.github, '_blank');
                output = 'Opening GitHub profile...';
                break;
            case 'date':
                output = new Date().toLocaleString();
                break;
            case 'sudo':
                output = <span className="text-red-500">Permission denied: You are not root. Nice try though!</span>;
                break;
            case 'clear':
                setHistory([]);
                setInput('');
                return;
            case '':
                output = '';
                break;
            default:
                if (cmd.startsWith('echo ')) {
                    output = cmd.substring(5);
                } else {
                    output = <span className="text-red-500">Command not found: {cmd}. Type 'help' for available commands.</span>;
                }
        }

        setHistory(prev => [...prev, { input: cmd, output }]);
        setInput('');
        setSuggestion('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Tab' && suggestion) {
            e.preventDefault();
            setInput(suggestion);
            setSuggestion('');
        }
    };

    return (
        <div className="w-full max-w-3xl mx-auto my-20 p-4" onClick={() => inputRef.current?.focus()}>
            <div className="bg-white rounded-lg overflow-hidden shadow-2xl border border-ink-200 font-mono text-sm ring-1 ring-black/5">
                <div className="bg-ink-50 px-4 py-2 flex items-center gap-2 border-b border-ink-200 select-none">
                    <TerminalIcon size={14} className="text-ink-500" />
                    <span className="text-ink-600 font-medium">guest@portfolio:~</span>
                    <div className="flex gap-1.5 ml-auto">
                        <div className="w-3 h-3 rounded-full bg-red-500/80 border border-black/10" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80 border border-black/10" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80 border border-black/10" />
                    </div>
                </div>

                <div ref={containerRef} className="p-6 h-96 overflow-y-auto text-ink-900 space-y-4 custom-scrollbar bg-white">
                    {history.map((entry, i) => (
                        <div key={i} className="space-y-1">
                            <div className="flex items-center gap-2 text-accent-main select-none">
                                <span>➜</span>
                                <span className="text-ink-400">~</span>
                                <span className="text-ink-900 font-bold">{entry.input}</span>
                            </div>
                            <div className="text-ink-700 pl-5 leading-relaxed">{entry.output}</div>
                        </div>
                    ))}

                    <form onSubmit={handleCommand} className="flex items-center gap-2 text-accent-main">
                        <span className="select-none">➜</span>
                        <span className="text-ink-400 select-none">~</span>
                        <div className="relative flex-1">
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKeyDown}
                                className="w-full bg-transparent border-none outline-none text-ink-900 placeholder-ink-400 font-bold"
                                placeholder="Type 'help'..."
                                autoComplete="off"
                                spellCheck={false}
                            />
                            {suggestion && (
                                <div className="absolute left-0 top-0 pointer-events-none text-ink-400">
                                    <span className="invisible">{input}</span>
                                    <span className="opacity-50">{suggestion.slice(input.length)}</span>
                                </div>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
