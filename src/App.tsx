/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ErrorBoundary } from 'react-error-boundary';
import { 
  Youtube, 
  CreditCard, 
  Download, 
  Clock, 
  Gamepad2, 
  ExternalLink,
  ChevronRight,
  Monitor,
  Smartphone,
  Cpu,
  ShieldCheck,
  RefreshCcw,
  AlertTriangle
} from 'lucide-react';
import { cn } from './lib/utils';
import { trackEvent } from './lib/supabase';

// --- Error Handlers ---

const ErrorFallback = ({ error, resetErrorBoundary }: any) => {
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-red-500/30 rounded-2xl p-8 text-center backdrop-blur-xl">
        <div className="flex justify-center mb-6">
          <div className="h-16 w-16 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center">
            <AlertTriangle className="text-red-500" size={32} />
          </div>
        </div>
        <h2 className="font-orbitron text-xl font-bold text-white mb-2 uppercase tracking-tight">System Malfunction</h2>
        <p className="text-slate-400 text-sm mb-8 font-sans">
          Website mendeteksi ketidakkonsistenan data. Hubungi admin atau coba segarkan sistem.
        </p>
        <button
          onClick={resetErrorBoundary}
          className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-400 text-white font-bold py-3 rounded-xl transition-all font-orbitron text-sm uppercase tracking-widest"
        >
          <RefreshCcw size={16} />
          Reboot System
        </button>
      </div>
    </div>
  );
};

// --- Custom Icons ---

const TikTokIcon = ({ size = 20, className = "" }: { size?: number, className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

// --- Components ---

const SystemStatus = () => {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    window.addEventListener('online', () => setIsOnline(true));
    window.addEventListener('offline', () => setIsOnline(false));
    return () => {
      window.removeEventListener('online', () => setIsOnline(true));
      window.removeEventListener('offline', () => setIsOnline(false));
    };
  }, []);

  return (
    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-sm">
      <div className={cn(
        "h-1.5 w-1.5 rounded-full animate-pulse",
        isOnline ? "bg-cyan-500 shadow-[0_0_8px_rgba(34,211,238,0.8)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"
      )} />
      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
        {isOnline ? "System Online" : "System Offline"}
      </span>
    </div>
  );
};

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('id-ID', { hour12: false });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('id-ID', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="flex flex-col items-end font-mono">
      <div className="text-2xl md:text-3xl font-bold tracking-tighter text-cyan-400 glow-cyan">
        {formatTime(time)}
      </div>
      <div className="text-[10px] md:text-xs text-cyan-500/60 uppercase tracking-widest">
        {formatDate(time)}
      </div>
    </div>
  );
};

interface GameCardProps {
  title: string;
  subtitle: string;
  gameTitle: string;
  description: string;
  tiktokUrl: string;
  downloadUrl: string;
  color: 'cyan' | 'purple';
  icon: React.ReactNode;
}

const GameCard = ({ 
  title, 
  subtitle, 
  gameTitle, 
  description, 
  tiktokUrl, 
  downloadUrl, 
  color,
  icon 
}: GameCardProps) => {
  const isCyan = color === 'cyan';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border bg-slate-900/40 p-1 backdrop-blur-xl transition-all duration-500",
        isCyan ? "border-cyan-500/30 hover:border-cyan-400" : "border-purple-500/30 hover:border-purple-400"
      )}
    >
      <div className="relative z-10 flex flex-col h-full p-6 md:p-8">
        <div className="flex items-start justify-between mb-8">
          <div className={cn(
            "rounded-xl p-3 bg-slate-800/50 border",
            isCyan ? "border-cyan-500/20 text-cyan-400" : "border-purple-500/20 text-purple-400"
          )}>
            {icon}
          </div>
          <motion.a 
            href={tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ x: 5 }}
            className={cn(
              "flex items-center gap-2 text-xs font-mono tracking-wider uppercase opacity-60 hover:opacity-100 transition-opacity",
              isCyan ? "text-cyan-400" : "text-purple-400"
            )}
          >
            Visit TikTok <ExternalLink size={14} />
          </motion.a>
        </div>

        <div className="mb-4">
          <h2 className={cn(
            "font-orbitron text-2xl md:text-3xl font-black uppercase tracking-tight",
            isCyan ? "text-cyan-400 glow-cyan" : "text-purple-400 glow-purple"
          )}>
            {title}
          </h2>
          <p className="text-xs font-mono text-slate-500 uppercase tracking-[0.2em] mt-1">
            {subtitle}
          </p>
        </div>

        <div className="space-y-4 mb-8 flex-grow">
          <div className="h-[1px] w-full bg-slate-800" />
          <h3 className="text-lg font-semibold text-slate-200">{gameTitle}</h3>
          <p className="text-sm text-slate-400 leading-relaxed font-sans">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <motion.a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('download_click', { game: title })}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              "flex items-center justify-center gap-3 rounded-xl py-4 font-orbitron text-sm font-bold uppercase tracking-widest transition-all",
              isCyan 
                ? "bg-cyan-500 text-slate-950 hover:bg-cyan-400 border-glow-cyan" 
                : "bg-purple-500 text-slate-950 hover:bg-purple-400 border-glow-purple"
            )}
          >
            <Download size={18} />
            Download Sekarang
          </motion.a>
        </div>
      </div>

      {/* Background patterns */}
      <div className={cn(
        "absolute -right-8 -top-8 h-32 w-32 rounded-full blur-[80px] opacity-20",
        isCyan ? "bg-cyan-500" : "bg-purple-500"
      )} />
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
    </motion.div>
  );
};

export default function App() {
  useEffect(() => {
    trackEvent('page_view');
  }, []);

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-cyan-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 cyber-grid opacity-20" />
        <div className="absolute top-1/4 -left-20 h-[500px] w-[500px] rounded-full bg-cyan-900/20 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 h-[500px] w-[500px] rounded-full bg-purple-900/20 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 md:px-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16 border-b border-slate-800/50 pb-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full border-2 border-cyan-500/50 flex items-center justify-center bg-slate-900">
              <Gamepad2 className="text-cyan-400" />
            </div>
            <div>
              <h1 className="font-orbitron text-3xl font-black uppercase tracking-tighter text-white">
                RAFZ <span className="text-cyan-500">OFFICIAL</span>
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <p className="text-[10px] font-mono text-cyan-500/50 uppercase tracking-[0.3em]">
                  Cyber Content Creator
                </p>
                <SystemStatus />
              </div>
            </div>
          </div>
          <DigitalClock />
        </header>

        {/* Main Content */}
        <main className="space-y-24">
          {/* Hero Section / Cards */}
          <section className="grid md:grid-cols-2 gap-8 items-stretch">
            <GameCard 
              title="RAFZ || FF"
              subtitle="Garena Free Fire"
              gameTitle="Master of Survival"
              description="Platform tempat saya berbagi gameplay, tips, dan momen epic di dunia Free Fire. Bergabunglah dengan komunitas survivor dan kuasai Booyah bersama kami."
              tiktokUrl="https://www.tiktok.com/@rafzzzz.ff?_r=1&_t=ZS-95f1RoH2XR7"
              downloadUrl="https://play.google.com/store/apps/details?id=com.dts.freefireth"
              color="cyan"
              icon={<Smartphone size={24} />}
            />
            <GameCard 
              title="RAFZ || MLBB"
              subtitle="Mobile Legends: Bang Bang"
              gameTitle="Legendary Strategist"
              description="Tempat berkumpul para pemain Mobile Legends. Kami membahas meta terbaru, build item terkuat, dan strategi tim untuk memenangkan setiap ranked match."
              tiktokUrl="https://www.tiktok.com/@rafz_ml?_r=1&_t=ZS-95f1WbAbrnA"
              downloadUrl="https://play.google.com/store/apps/details?id=com.mobile.legends"
              color="purple"
              icon={<ShieldCheck size={24} />}
            />
          </section>

          {/* About Section */}
          <section className="max-w-3xl mx-auto space-y-8">
            <div className="text-center">
              <h2 className="font-orbitron text-2xl font-bold uppercase tracking-widest text-white mb-4">
                Mengapa Konten Kreator <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                  MLBB & FREE FIRE?
                </span>
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full mb-8" />
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                {
                  title: "Passion & Skill",
                  text: "Game adalah cara kami berekspresi. Menjadi konten kreator memungkinkan saya menyalurkan kreativitas sambil mengasah mekanik game.",
                  icon: <Cpu className="text-cyan-400" size={20} />
                },
                {
                  title: "Community First",
                  text: "Kami ingin membangun komunitas yang positif di Indonesia, di mana setiap pemain bisa belajar dan tumbuh bersama tanpa toxic.",
                  icon: <Monitor className="text-purple-400" size={20} />
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl hover:border-slate-700 transition-colors"
                >
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="text-lg font-bold text-slate-100 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-sans">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-32 pt-16 border-t border-slate-800/50">
          <div className="flex flex-col items-center gap-12 text-center pb-12">
            <div className="space-y-4">
              <h2 className="font-orbitron text-lg font-bold uppercase tracking-widest">Connect with Me</h2>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { icon: <TikTokIcon />, label: "TikTok FF", href: "https://www.tiktok.com/@rafzzzz.ff?_r=1&_t=ZS-95f1RoH2XR7", color: "hover:bg-slate-800" },
                  { icon: <TikTokIcon />, label: "TikTok ML", href: "https://www.tiktok.com/@rafz_ml?_r=1&_t=ZS-95f1WbAbrnA", color: "hover:bg-slate-800" },
                  { icon: <Youtube />, label: "YouTube", href: "https://youtube.com/@xunz.selena.tiktok?si=U9relny4ia2OLS5L", color: "hover:bg-red-500/20" },
                  { icon: <CreditCard />, label: "Saweria", href: "https://saweria.co/widgets/alert?streamKey=6002d4545d4809531e7a8b72fa431fe8", color: "hover:bg-yellow-500/20" }
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={cn(
                      "flex items-center gap-3 px-6 py-3 rounded-full border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-white transition-all",
                      social.color
                    )}
                  >
                    {social.icon}
                    <span className="text-xs font-mono font-bold uppercase tracking-widest">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">
                &copy; {new Date().getFullYear()} RAFZ OFFICIAL. All Systems Operational.
              </p>
              <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-cyan-500/30">
                <span>ESTABLISHED 4.19.2026</span>
                <span className="h-1 w-1 bg-cyan-500/30 rounded-full" />
                <span>CYBER_PROTOCOL_v04</span>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
    </ErrorBoundary>
  );
}
