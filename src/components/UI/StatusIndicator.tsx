import { useState } from 'react';

export default function StatusIndicator() {
    const [showTooltip, setShowTooltip] = useState(false);

    return (
        <div
            className="relative inline-flex items-center"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
        >
            {/* Pulsing Dot */}
            <div className="relative">
                <div className="w-2 h-2 bg-ink-900 rounded-full animate-pulse-glow" />
                <div className="absolute inset-0 w-2 h-2 bg-ink-700 rounded-full animate-ping opacity-75" />
            </div>

            {/* Tooltip */}
            {showTooltip && (
                <div className="absolute left-full ml-3 px-3 py-2 bg-ink-900 text-white text-xs font-medium rounded shadow-lg whitespace-nowrap z-50">
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-ink-400 rounded-full" />
                        <span>System Status: Operational</span>
                    </div>
                    <div className="text-ink-300 mt-1">Open to Work</div>
                    {/* Arrow */}
                    <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-ink-900" />
                </div>
            )}
        </div>
    );
}
