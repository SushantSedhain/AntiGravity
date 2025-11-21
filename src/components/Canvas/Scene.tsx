export default function Scene() {
    return (
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-canvas-50 transition-colors duration-0">
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] opacity-30 dark:opacity-20">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(var(--color-accent-main),0.1),transparent_50%)] blur-3xl transform translate-x-[-20%] translate-y-[-20%]" />
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(var(--color-accent-light),0.1),transparent_50%)] blur-3xl transform translate-x-[20%] translate-y-[20%]" />
                <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(var(--color-accent-dark),0.1),transparent_50%)] blur-3xl transform translate-x-[-20%] translate-y-[20%]" />
            </div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
        </div>
    );
}
