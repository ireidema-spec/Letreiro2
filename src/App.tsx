/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Settings2, 
  Type, 
  MoveHorizontal, 
  Palette, 
  Maximize2, 
  Minimize2, 
  Play, 
  Pause,
  RotateCcw,
  Monitor,
  Layout
} from 'lucide-react';
import { cn } from './lib/utils';

type MarqueeSettings = {
  text: string;
  speed: number;
  fontSize: number;
  color: string;
  backgroundColor: string;
  isUppercase: boolean;
  fontWeight: string;
  letterSpacing: string;
};

export default function App() {
  const [settings, setSettings] = useState<MarqueeSettings>({
    text: 'BEM-VINDO AO LUMINA MARQUEE • DESIGN MODERNO • INTERFACE LIMPA',
    speed: 15,
    fontSize: 120,
    color: '#18181b',
    backgroundColor: '#ffffff',
    isUppercase: true,
    fontWeight: '700',
    letterSpacing: '-0.02em',
  });

  const [isPaused, setIsPaused] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const handleReset = () => {
    setSettings({
      text: 'BEM-VINDO AO LUMINA MARQUEE • DESIGN MODERNO • INTERFACE LIMPA',
      speed: 15,
      fontSize: 120,
      color: '#18181b',
      backgroundColor: '#ffffff',
      isUppercase: true,
      fontWeight: '700',
      letterSpacing: '-0.02em',
    });
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex flex-col transition-colors duration-500"
      style={{ backgroundColor: settings.backgroundColor }}
    >
      {/* Marquee Display Area */}
      <div 
        className={cn(
          "flex-1 flex items-center overflow-hidden relative group cursor-pointer",
          isFullscreen ? "h-screen" : "h-[60vh]"
        )}
        onClick={() => isFullscreen && setShowControls(!showControls)}
      >
        <div className="w-full marquee-container">
          <div 
            className="marquee-content"
            style={{ 
              animationDuration: `${30 - settings.speed}s`,
              animationPlayState: isPaused ? 'paused' : 'running',
              color: settings.color,
              fontSize: `${settings.fontSize}px`,
              fontWeight: settings.fontWeight,
              letterSpacing: settings.letterSpacing,
              textTransform: settings.isUppercase ? 'uppercase' : 'none',
              fontFamily: 'var(--font-display)',
            }}
          >
            <span className="pr-12">{settings.text}</span>
            <span className="pr-12">{settings.text}</span>
            <span className="pr-12">{settings.text}</span>
          </div>
        </div>

        {/* Floating Quick Actions */}
        <AnimatePresence>
          {(!isFullscreen || showControls) && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-xl border border-zinc-200"
            >
              <button 
                onClick={() => setIsPaused(!isPaused)}
                className="p-3 hover:bg-zinc-100 rounded-full transition-colors"
                title={isPaused ? "Play" : "Pause"}
              >
                {isPaused ? <Play size={20} fill="currentColor" /> : <Pause size={20} fill="currentColor" />}
              </button>
              <div className="w-px h-6 bg-zinc-200 mx-1" />
              <button 
                onClick={toggleFullscreen}
                className="p-3 hover:bg-zinc-100 rounded-full transition-colors"
                title="Fullscreen"
              >
                {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
              </button>
              <button 
                onClick={handleReset}
                className="p-3 hover:bg-zinc-100 rounded-full transition-colors text-zinc-500"
                title="Reset"
              >
                <RotateCcw size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Control Panel */}
      <AnimatePresence>
        {!isFullscreen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white border-t border-zinc-200 p-8 overflow-hidden"
          >
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Text Input Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-zinc-500 mb-2">
                  <Type size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">Conteúdo</span>
                </div>
                <textarea
                  value={settings.text}
                  onChange={(e) => setSettings({ ...settings, text: e.target.value })}
                  className="w-full p-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none transition-all resize-none h-32 font-medium"
                  placeholder="Digite seu texto aqui..."
                />
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      checked={settings.isUppercase}
                      onChange={(e) => setSettings({ ...settings, isUppercase: e.target.checked })}
                      className="w-4 h-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900"
                    />
                    <span className="text-sm font-medium text-zinc-600 group-hover:text-zinc-900 transition-colors">MAIÚSCULAS</span>
                  </label>
                </div>
              </div>

              {/* Appearance Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-zinc-500 mb-2">
                  <Settings2 size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">Aparência</span>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-zinc-500">Tamanho da Fonte</span>
                    <span className="text-zinc-900">{settings.fontSize}px</span>
                  </div>
                  <input 
                    type="range" min="20" max="400" step="1"
                    value={settings.fontSize}
                    onChange={(e) => setSettings({ ...settings, fontSize: parseInt(e.target.value) })}
                    className="w-full accent-zinc-900"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-zinc-500">Velocidade</span>
                    <span className="text-zinc-900">{settings.speed}</span>
                  </div>
                  <input 
                    type="range" min="1" max="28" step="1"
                    value={settings.speed}
                    onChange={(e) => setSettings({ ...settings, speed: parseInt(e.target.value) })}
                    className="w-full accent-zinc-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-zinc-400 uppercase">Peso</span>
                    <select 
                      value={settings.fontWeight}
                      onChange={(e) => setSettings({ ...settings, fontWeight: e.target.value })}
                      className="w-full p-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm font-medium outline-none"
                    >
                      <option value="300">Leve</option>
                      <option value="400">Regular</option>
                      <option value="600">Semi-Bold</option>
                      <option value="700">Negrito</option>
                      <option value="900">Black</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-zinc-400 uppercase">Espaçamento</span>
                    <select 
                      value={settings.letterSpacing}
                      onChange={(e) => setSettings({ ...settings, letterSpacing: e.target.value })}
                      className="w-full p-2 bg-zinc-50 border border-zinc-200 rounded-lg text-sm font-medium outline-none"
                    >
                      <option value="-0.05em">Apertado</option>
                      <option value="-0.02em">Normal</option>
                      <option value="0.05em">Largo</option>
                      <option value="0.1em">Extra Largo</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Colors Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-zinc-500 mb-2">
                  <Palette size={18} />
                  <span className="text-xs font-bold uppercase tracking-wider">Cores</span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200 rounded-xl">
                    <span className="text-sm font-medium text-zinc-600">Cor do Texto</span>
                    <input 
                      type="color" 
                      value={settings.color}
                      onChange={(e) => setSettings({ ...settings, color: e.target.value })}
                      className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                    />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-zinc-50 border border-zinc-200 rounded-xl">
                    <span className="text-sm font-medium text-zinc-600">Cor de Fundo</span>
                    <input 
                      type="color" 
                      value={settings.backgroundColor}
                      onChange={(e) => setSettings({ ...settings, backgroundColor: e.target.value })}
                      className="w-8 h-8 rounded-lg cursor-pointer border-none bg-transparent"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <div className="flex flex-wrap gap-2">
                    {[
                      { bg: '#ffffff', text: '#18181b' },
                      { bg: '#18181b', text: '#ffffff' },
                      { bg: '#fef3c7', text: '#92400e' },
                      { bg: '#dcfce7', text: '#166534' },
                      { bg: '#fee2e2', text: '#991b1b' },
                      { bg: '#dbeafe', text: '#1e40af' },
                    ].map((preset, i) => (
                      <button
                        key={i}
                        onClick={() => setSettings({ ...settings, backgroundColor: preset.bg, color: preset.text })}
                        className="w-8 h-8 rounded-full border border-zinc-200 shadow-sm transition-transform hover:scale-110"
                        style={{ backgroundColor: preset.bg }}
                      >
                        <div className="w-3 h-3 mx-auto rounded-full" style={{ backgroundColor: preset.text }} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Info */}
            <div className="max-w-5xl mx-auto mt-12 pt-8 border-t border-zinc-100 flex justify-between items-center text-zinc-400">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <Monitor size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Lumina Display Engine v1.0</span>
                </div>
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest">
                Feito com Precisão
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Hint */}
      {isFullscreen && showControls && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed top-8 right-8 text-white/50 text-[10px] font-bold uppercase tracking-widest pointer-events-none"
        >
          Pressione ESC para sair • Clique para ocultar controles
        </motion.div>
      )}
    </div>
  );
}
