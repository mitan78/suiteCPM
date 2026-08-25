"use client";

import React from 'react';
import { motion } from "motion/react";

function HeroBackground() {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none bg-[#FAFAFA] dark:bg-[#0B0F19] transition-colors duration-300 -z-10">
            {/* Cross Grid Pattern */}
            <svg
                className="absolute inset-0 h-full w-full opacity-40 dark:opacity-30"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <pattern
                        id="cross-pattern"
                        width="60"
                        height="60"
                        patternUnits="userSpaceOnUse"
                    >
                        <path d="M 30 25 L 30 35 M 25 30 L 35 30" stroke="currentColor" className="text-gray-300 dark:text-gray-700" strokeWidth="1" fill="none" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#cross-pattern)" />
            </svg>

            {/* Animated Glowing Concentric Arcs */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[1200px] h-[1200px] pointer-events-none opacity-80 dark:opacity-60">
                <svg className="w-full h-full" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="arc-glow-primary" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#301E5F" stopOpacity="0" />
                            <stop offset="50%" stopColor="#301E5F" stopOpacity="1" />
                            <stop offset="100%" stopColor="#301E5F" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="arc-glow-secondary" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#FFE55B" stopOpacity="0" />
                            <stop offset="50%" stopColor="#FFE55B" stopOpacity="1" />
                            <stop offset="100%" stopColor="#FFE55B" stopOpacity="0" />
                        </linearGradient>
                        <linearGradient id="arc-glow-blue" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                            <stop offset="50%" stopColor="#3b82f6" stopOpacity="1" />
                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* R=400 (800px diameter) */}
                    <circle cx="600" cy="600" r="400" fill="none" stroke="currentColor" className="text-gray-300 dark:text-white/[0.05]" strokeWidth="1" />
                    <circle cx="600" cy="600" r="400" pathLength="100" fill="none" stroke="url(#arc-glow-secondary)" strokeWidth="3" strokeLinecap="round" strokeDasharray="15 100" style={{ animation: 'dash-orbit-reverse 8s linear infinite' }} />

                    {/* R=450 (900px diameter) */}
                    <circle cx="600" cy="600" r="450" fill="none" stroke="currentColor" className="text-gray-300 dark:text-white/[0.05]" strokeWidth="1" />
                    <circle cx="600" cy="600" r="450" pathLength="100" fill="none" stroke="url(#arc-glow-blue)" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 100" style={{ animation: 'dash-orbit 10s linear infinite' }} />

                    {/* R=500 (1000px diameter) */}
                    <circle cx="600" cy="600" r="500" fill="none" stroke="currentColor" className="text-gray-300 dark:text-white/[0.05]" strokeWidth="1" />
                    <circle cx="600" cy="600" r="500" pathLength="100" fill="none" stroke="url(#arc-glow-primary)" strokeWidth="4" strokeLinecap="round" strokeDasharray="20 100" style={{ animation: 'dash-orbit-reverse 12s linear infinite' }} />

                    {/* R=550 (1100px diameter) */}
                    <circle cx="600" cy="600" r="550" fill="none" stroke="currentColor" className="text-gray-300 dark:text-white/[0.05]" strokeWidth="1" />
                    <circle cx="600" cy="600" r="550" pathLength="100" fill="none" stroke="url(#arc-glow-secondary)" strokeWidth="2" strokeLinecap="round" strokeDasharray="12 100" style={{ animation: 'dash-orbit 15s linear infinite' }} />

                    {/* R=600 (1200px diameter) */}
                    <circle cx="600" cy="600" r="600" fill="none" stroke="currentColor" className="text-gray-300 dark:text-white/[0.05]" strokeWidth="1" />
                    <circle cx="600" cy="600" r="600" pathLength="100" fill="none" stroke="url(#arc-glow-blue)" strokeWidth="3" strokeLinecap="round" strokeDasharray="10 100" style={{ animation: 'dash-orbit-reverse 18s linear infinite' }} />
                </svg>
            </div>

            {/* Diagonal Dashes on the Right */}
            <div className="absolute right-[5%] top-[10%] w-[300px] h-[600px] opacity-30 dark:opacity-20" style={{ WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)' }}>
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="dash-pattern" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                            <path d="M 15 10 L 15 20" stroke="currentColor" className="text-gray-400 dark:text-gray-600" strokeWidth="1.5" strokeLinecap="round" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#dash-pattern)" />
                </svg>
            </div>

            {/* Glowing Colored Dots */}
            <div className="absolute left-[20%] top-[25%] w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_12px_3px_rgba(34,197,94,0.4)] dark:shadow-[0_0_12px_3px_rgba(34,197,94,0.6)]" style={{ animation: 'float-up 4s ease-in-out infinite' }} />
            <div className="absolute left-[20%] top-[55%] w-1.5 h-1.5 rounded-full bg-pink-500 shadow-[0_0_12px_3px_rgba(236,72,153,0.4)] dark:shadow-[0_0_12px_3px_rgba(236,72,153,0.6)]" style={{ animation: 'float-down 5s ease-in-out infinite 1s' }} />
            <div className="absolute right-[25%] top-[30%] w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_12px_3px_rgba(59,130,246,0.4)] dark:shadow-[0_0_12px_3px_rgba(59,130,246,0.6)]" style={{ animation: 'float-up 6s ease-in-out infinite 2s' }} />
            <div className="absolute right-[25%] top-[60%] w-1.5 h-1.5 rounded-full bg-gray-400 dark:bg-white shadow-[0_0_12px_3px_rgba(156,163,175,0.4)] dark:shadow-[0_0_12px_3px_rgba(255,255,255,0.6)]" style={{ animation: 'float-down 7s ease-in-out infinite 3s' }} />
            <div className="absolute left-[40%] top-[15%] w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_12px_3px_rgba(168,85,247,0.4)] dark:shadow-[0_0_12px_3px_rgba(168,85,247,0.6)]" style={{ animation: 'float-up 4.5s ease-in-out infinite 0.5s' }} />
            <div className="absolute right-[40%] top-[80%] w-1.5 h-1.5 rounded-full bg-orange-500 shadow-[0_0_12px_3px_rgba(249,115,22,0.4)] dark:shadow-[0_0_12px_3px_rgba(249,115,22,0.6)]" style={{ animation: 'float-down 6.5s ease-in-out infinite 1.5s' }} />
            <div className="absolute left-[10%] top-[80%] w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_3px_rgba(34,211,238,0.4)] dark:shadow-[0_0_12px_3px_rgba(34,211,238,0.6)]" style={{ animation: 'float-up 5.5s ease-in-out infinite 2.5s' }} />
            <div className="absolute right-[10%] top-[20%] w-1.5 h-1.5 rounded-full bg-yellow-400 shadow-[0_0_12px_3px_rgba(250,204,21,0.4)] dark:shadow-[0_0_12px_3px_rgba(250,204,21,0.6)]" style={{ animation: 'float-down 7.5s ease-in-out infinite 0.8s' }} />

            {/* Subtle Gradient Glows */}
            <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-[120px] -translate-y-1/2" style={{ animation: 'slow-pan 20s ease-in-out infinite' }} />
            <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-500/5 dark:bg-purple-500/10 rounded-full blur-[120px] translate-y-1/2" style={{ animation: 'slow-pan-reverse 25s ease-in-out infinite 2s' }} />
            
            {/* Inject CSS Keyframes directly to avoid global.css dependency */}
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes dash-orbit {
                    from { stroke-dashoffset: 100; }
                    to { stroke-dashoffset: 0; }
                }
                @keyframes dash-orbit-reverse {
                    from { stroke-dashoffset: -100; }
                    to { stroke-dashoffset: 0; }
                }
                @keyframes float-up {
                    0%, 100% { transform: translateY(0); opacity: 0.4; }
                    50% { transform: translateY(-18px); opacity: 1; }
                }
                @keyframes float-down {
                    0%, 100% { transform: translateY(0); opacity: 0.4; }
                    50% { transform: translateY(18px); opacity: 1; }
                }
                @keyframes slow-pan {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(50px, 30px); }
                }
                @keyframes slow-pan-reverse {
                    0%, 100% { transform: translate(0, 0); }
                    50% { transform: translate(-50px, -30px); }
                }
            `}} />
        </div>
    );
}

export default HeroBackground;