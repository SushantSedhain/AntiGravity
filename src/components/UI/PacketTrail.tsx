import { useEffect, useRef } from 'react';

interface Glyph {
    x: number;
    y: number;
    vx: number;
    vy: number;
    char: string;
    opacity: number;
    fontSize: number;
}

const GLYPHS = [
    'ls', 'pwd', 'cat', 'nano', 'vi', 'grep', 'ssh', 'sudo',
    'top', 'ps', 'kill', 'chmod', 'chown', 'df', 'du', 'tar',
    'ping', 'curl', 'wget', 'netstat', 'iptables', 'systemctl',
    'journalctl', 'docker', 'git', 'nginx', 'apache', 'mysql'
];

export default function PacketTrail() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Create glyphs (text fragments) - only on sides
        const glyphs: Glyph[] = [];
        const glyphCount = 12;

        for (let i = 0; i < glyphCount; i++) {
            // Spawn glyphs only on left 25% or right 25% of screen
            const spawnOnLeft = Math.random() < 0.5;
            const xPosition = spawnOnLeft
                ? Math.random() * (canvas.width * 0.25) // Left 25%
                : canvas.width * 0.75 + Math.random() * (canvas.width * 0.25); // Right 25%

            glyphs.push({
                x: xPosition,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 1.2,
                vy: (Math.random() - 0.5) * 1.2,
                char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
                opacity: 0.5 + Math.random() * 0.3,
                fontSize: 14 + Math.random() * 8
            });
        }

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            glyphs.forEach(glyph => {
                // Set font
                ctx.font = `${glyph.fontSize}px "Courier New", monospace`;
                ctx.fillStyle = `rgba(156, 163, 175, ${glyph.opacity})`;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';

                // Draw glyph
                ctx.fillText(glyph.char, glyph.x, glyph.y);

                // Update position
                glyph.x += glyph.vx;
                glyph.y += glyph.vy;

                // Wrap around edges, but keep in side zones
                // Determine which side zone this glyph belongs to
                const isLeftZone = glyph.x < canvas.width * 0.5;

                if (isLeftZone) {
                    // Left zone: 0% to 25%
                    if (glyph.x < -20) glyph.x = canvas.width * 0.25;
                    if (glyph.x > canvas.width * 0.25) glyph.x = -20;
                } else {
                    // Right zone: 75% to 100%
                    if (glyph.x < canvas.width * 0.75) glyph.x = canvas.width + 20;
                    if (glyph.x > canvas.width + 20) glyph.x = canvas.width * 0.75;
                }

                // Vertical wrapping
                if (glyph.y < -20) glyph.y = canvas.height + 20;
                if (glyph.y > canvas.height + 20) glyph.y = -20;

                // Occasionally change the character
                if (Math.random() < 0.01) {
                    glyph.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                }
            });

            requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
        />
    );
}
