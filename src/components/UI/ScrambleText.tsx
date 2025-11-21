import { useState, useEffect } from 'react';

interface ScrambleTextProps {
    text: string;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'span';
}

const CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`';

export default function ScrambleText({ text, className = '', as: Component = 'span' }: ScrambleTextProps) {
    const [displayText, setDisplayText] = useState(text);
    const [isScrambling, setIsScrambling] = useState(false);

    const scramble = () => {
        if (isScrambling) return;

        setIsScrambling(true);
        let iteration = 0;
        const maxIterations = text.length;

        const interval = setInterval(() => {
            setDisplayText(
                text
                    .split('')
                    .map((char, index) => {
                        if (char === ' ') return ' ';
                        if (index < iteration) return text[index];
                        return CHARS[Math.floor(Math.random() * CHARS.length)];
                    })
                    .join('')
            );

            iteration += 1 / 3;

            if (iteration >= maxIterations) {
                clearInterval(interval);
                setDisplayText(text);
                setIsScrambling(false);
            }
        }, 30);
    };

    useEffect(() => {
        setDisplayText(text);
    }, [text]);

    return (
        <Component
            className={className}
            onMouseEnter={scramble}
        >
            {displayText}
        </Component>
    );
}
