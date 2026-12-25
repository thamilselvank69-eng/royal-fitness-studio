import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  baseOpacity: number;
  pulseSpeed: number;
  color: string;
  glowColor: string;
}

export const AmbientGoldBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Rich Glowing Gold Palette for high visibility
    const goldPalette = [
      { fill: 'rgba(255, 215, 0, ', glow: '#FFD700' },    // Pure Vivid Gold
      { fill: 'rgba(244, 197, 66, ', glow: '#F4C542' },    // Royal Bright Gold
      { fill: 'rgba(255, 180, 0, ', glow: '#FFB400' },     // Intense Amber Ember
      { fill: 'rgba(255, 240, 160, ', glow: '#FFF0A0' },   // Shining White-Gold Starlight
    ];

    const particleCount = width < 768 ? 22 : 42;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const paletteChoice = goldPalette[Math.floor(Math.random() * goldPalette.length)];
      const baseOp = Math.random() * 0.5 + 0.45;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2.8 + 1.2,
        speedX: (Math.random() - 0.5) * 0.7,
        speedY: -Math.random() * 0.8 - 0.25,
        opacity: baseOp,
        baseOpacity: baseOp,
        pulseSpeed: Math.random() * 0.025 + 0.015,
        color: paletteChoice.fill,
        glowColor: paletteChoice.glow,
      });
    }

    let time = 0;
    let lastFrameTime = 0;
    const frameInterval = 1000 / 30; // Cap at 30fps to keep main thread free

    const render = (now: number) => {
      animationFrameId = requestAnimationFrame(render);
      if (document.hidden || now - lastFrameTime < frameInterval) return;
      lastFrameTime = now;

      time += 0.03;
      ctx.clearRect(0, 0, width, height);

      // 1. Draw Organic Floating Particles with Soft Halos (no expensive shadowBlur)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.opacity = p.baseOpacity + Math.sin(time * 3 + i) * 0.25;
        p.x += p.speedX + Math.sin(time + i) * 0.3;
        p.y += p.speedY;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const currentOpacity = Math.max(0.15, Math.min(1, p.opacity));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3.2, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${(currentOpacity * 0.28).toFixed(2)})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${currentOpacity.toFixed(2)})`;
        ctx.fill();
      }

      // 2. Draw Dynamic Connective Constellation Webbing using squared distance
      const maxDist = width < 768 ? 90 : 120;
      const maxDistSq = maxDist * maxDist;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const lineOpacity = (1 - Math.sqrt(distSq) / maxDist) * 0.32;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(244, 197, 66, ${lineOpacity.toFixed(2)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {/* 1. High Visibility Canvas Particle & Web Matrix */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-90" />

      {/* 2. Intense Golden Radial Aurora Waves (desktop only for 60fps mobile scrolling) */}
      <div className="hidden md:block absolute -top-[10%] left-[10%] w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-[#D4AF37]/25 via-[#F4C542]/15 to-transparent blur-[110px] animate-pulse-slow pointer-events-none" />
      <div className="hidden md:block absolute top-[35%] -right-[10%] w-[700px] h-[700px] rounded-full bg-gradient-to-bl from-[#FFB000]/22 via-[#D4AF37]/12 to-transparent blur-[130px] animate-pulse-slow pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="hidden md:block absolute top-[70%] left-[5%] w-[680px] h-[680px] rounded-full bg-gradient-to-tr from-[#F4C542]/20 via-[#FFD700]/12 to-transparent blur-[120px] animate-pulse-slow pointer-events-none" style={{ animationDelay: '4s' }} />
      <div className="hidden md:block absolute bottom-[2%] right-[15%] w-[550px] h-[550px] rounded-full bg-gradient-to-t from-[#D4AF37]/25 via-[#F4C542]/15 to-transparent blur-[100px] animate-pulse-slow pointer-events-none" style={{ animationDelay: '6s' }} />

      {/* 3. High-Contrast Golden Geometric Laser Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(244,197,66,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,197,66,0.06)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
    </div>
  );
};
