import { useEffect, useRef } from 'react';

export default function StatusGrid() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const cellSize = 20;
        let cols = 0;
        let rows = 0;
        let cells: { flash: number; color: 'green' | 'amber' }[][] = [];

        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            if (!parent) return;

            canvas.width = parent.offsetWidth;
            canvas.height = parent.offsetHeight;

            cols = Math.floor(canvas.width / cellSize);
            rows = Math.floor(canvas.height / cellSize);

            // Initialize cells
            cells = Array(rows).fill(null).map(() =>
                Array(cols).fill(null).map(() => ({
                    flash: 0,
                    color: Math.random() < 0.7 ? 'green' : 'amber'
                }))
            );
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw grid
            for (let row = 0; row < rows; row++) {
                for (let col = 0; col < cols; col++) {
                    const cell = cells[row][col];

                    // Random flash trigger (very rare)
                    if (Math.random() < 0.001) {
                        cell.flash = 1;
                    }

                    // Draw cell if flashing
                    if (cell.flash > 0) {
                        const x = col * cellSize;
                        const y = row * cellSize;

                        const color = cell.color === 'green'
                            ? `rgba(34, 197, 94, ${cell.flash * 0.15})` // Green with low opacity
                            : `rgba(251, 191, 36, ${cell.flash * 0.15})`; // Amber with low opacity

                        ctx.fillStyle = color;
                        ctx.fillRect(x, y, cellSize - 1, cellSize - 1);

                        // Fade out
                        cell.flash *= 0.95;
                        if (cell.flash < 0.01) cell.flash = 0;
                    }
                }
            }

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
            className="absolute inset-0 pointer-events-none opacity-60"
        />
    );
}
