import { useState, useEffect } from 'react';
import { Activity, Cpu, HardDrive, Wifi } from 'lucide-react';

export default function Dashboard() {
    const [stats, setStats] = useState({
        cpu: 12,
        memory: 42,
        network: 4.5,
        uptime: '99.99%'
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                ...prev,
                cpu: Math.max(5, Math.min(30, prev.cpu + (Math.random() * 10 - 5))),
                network: Math.max(1, Math.min(10, prev.network + (Math.random() * 2 - 1))),
            }));
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-canvas-50/90 border-t border-ink-200 backdrop-blur-sm py-3 px-6 z-40 hidden md:block">
            <div className="container mx-auto flex justify-between items-center text-xs font-mono text-ink-400">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <Activity size={14} className="text-green-500" />
                        <span>SYSTEM ONLINE</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Cpu size={14} />
                        <span>CPU: {stats.cpu.toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <HardDrive size={14} />
                        <span>MEM: {stats.memory}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Wifi size={14} />
                        <span>NET: {stats.network.toFixed(1)} Gbps</span>
                    </div>
                </div>
                <div>
                    UPTIME: {stats.uptime}
                </div>
            </div>
        </div>
    );
}
