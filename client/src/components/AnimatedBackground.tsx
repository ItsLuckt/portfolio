import { useEffect, useRef } from "react";
import { useTheme } from "@/hooks/use-theme";

type Crystal = {
  x: number;
  y: number;
  size: number;
  speed: number;
  rotation: number;
  rotationSpeed: number;
  alpha: number;
};

export default function AnimatedBackground() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDark = theme !== "light";

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.matchMedia("(max-width: 768px)").matches;
    const particleCount = reducedMotion ? 0 : isSmallScreen ? 22 : 48;
    const crystals: Crystal[] = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * 4 + 2,
      speed: Math.random() * 0.00018 + 0.00008,
      rotation: Math.random() * Math.PI,
      rotationSpeed: (Math.random() - 0.5) * 0.0008,
      alpha: Math.random() * 0.35 + 0.12,
    }));

    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const drawCrystal = (crystal: Crystal) => {
      const x = crystal.x * width;
      const y = crystal.y * height;
      const size = crystal.size;

      context.save();
      context.translate(x, y);
      context.rotate(crystal.rotation);
      context.globalAlpha = crystal.alpha;
      context.strokeStyle = isDark ? "rgba(103, 232, 249, 0.9)" : "rgba(14, 116, 144, 0.5)";
      context.lineWidth = 0.8;
      context.beginPath();
      context.moveTo(0, -size);
      context.lineTo(size * 0.65, 0);
      context.lineTo(0, size);
      context.lineTo(-size * 0.65, 0);
      context.closePath();
      context.stroke();
      context.restore();
    };

    const render = () => {
      time += 1;
      context.clearRect(0, 0, width, height);

      const background = context.createRadialGradient(
        width * 0.55,
        height * 0.2,
        0,
        width * 0.55,
        height * 0.2,
        Math.max(width, height),
      );
      background.addColorStop(0, isDark ? "rgba(9, 42, 66, 0.95)" : "rgba(219, 244, 250, 0.95)");
      background.addColorStop(0.55, isDark ? "rgba(5, 20, 37, 0.98)" : "rgba(239, 249, 252, 0.98)");
      background.addColorStop(1, isDark ? "rgba(3, 11, 22, 1)" : "rgba(244, 250, 252, 1)");
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);

      const glows = [
        { x: width * 0.18 + Math.sin(time * 0.003) * 30, y: height * 0.12, radius: width * 0.32 },
        { x: width * 0.85 + Math.cos(time * 0.002) * 24, y: height * 0.5, radius: width * 0.28 },
        { x: width * 0.42, y: height * 0.95 + Math.sin(time * 0.002) * 18, radius: width * 0.38 },
      ];
      glows.forEach((glow, index) => {
        const gradient = context.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, glow.radius);
        const color = isDark ? index === 1 ? "34, 211, 238" : "14, 165, 233" : "56, 189, 248";
        gradient.addColorStop(0, `rgba(${color}, ${isDark ? 0.12 : 0.1})`);
        gradient.addColorStop(1, `rgba(${color}, 0)`);
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);
      });

      context.strokeStyle = isDark ? "rgba(103, 232, 249, 0.055)" : "rgba(14, 116, 144, 0.08)";
      context.lineWidth = 1;
      const grid = isSmallScreen ? 72 : 94;
      const offset = reducedMotion ? 0 : (time * 0.18) % grid;
      for (let x = -grid + offset; x < width + grid; x += grid) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = -grid + offset; y < height + grid; y += grid) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      crystals.forEach((crystal) => {
        if (!reducedMotion) {
          crystal.y -= crystal.speed;
          crystal.rotation += crystal.rotationSpeed;
          if (crystal.y < -0.03) crystal.y = 1.03;
        }
        drawCrystal(crystal);
      });

      animationFrame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    render();

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none" />;
}