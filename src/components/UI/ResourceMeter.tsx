import { useEffect, useState } from 'react';

export default function ResourceMeter() {
    const [vmLoad, setVmLoad] = useState(42);
    const [uptime, setUptime] = useState(200);

    useEffect(() => {
        // Animate VM Load
        const loadInterval = setInterval(() => {
            setVmLoad(prev => {
                const change = (Math.random() - 0.5) * 15;
                const newLoad = prev + change;
                return Math.max(20, Math.min(75, newLoad));
            });
        }, 2000);

        // Slowly increment uptime
        const uptimeInterval = setInterval(() => {
            setUptime(prev => prev + 1);
        }, 86400000); // Once per day (for demo, you might want faster)

        return () => {
            clearInterval(loadInterval);
            clearInterval(uptimeInterval);
        };
    }, []);

    return (
        <div className="bg-white/80 backdrop-blur-sm border border-ink-200 rounded-lg p-4 shadow-sm">
            <div className="space-y-4">
                {/* VM Load */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-ink-600 uppercase tracking-wider">VM Load</span>
                        <span className="text-xs font-mono font-bold text-ink-900">{vmLoad.toFixed(1)}%</span>
                    </div>
                    <div className="h-1.5 bg-canvas-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-accent-main to-accent-dark transition-all duration-500 ease-out"
                            style={{ width: `${vmLoad}%` }}
                        />
                    </div>
                    <span className="text-[10px] text-ink-400 font-mono mt-1 block">Average</span>
                </div>

                {/* Service Uptime */}
                <div>
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-ink-600 uppercase tracking-wider">Service Uptime</span>
                        <span className="text-xs font-mono font-bold text-green-600">{uptime} Days</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[10px] text-ink-400 font-mono">Operational</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
