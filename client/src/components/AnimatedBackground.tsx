import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; radius: number; drift: number; phase: number };

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smallScreen = window.matchMedia("(max-width: 768px)").matches;
    const dots: Dot[] = Array.from({ length: reducedMotion ? 18 : smallScreen ? 32 : 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      radius: Math.random() * 1.3 + 0.3,
      drift: Math.random() * 0.00008 + 0.00002,
      phase: Math.random() * Math.PI * 2,
    }));
    let frame = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const render = () => {
      time += 1;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#06121f";
      context.fillRect(0, 0, width, height);

      const spotlight = context.createRadialGradient(width * 0.72, height * 0.16, 0, width * 0.72, height * 0.16, width * 0.65);
      spotlight.addColorStop(0, "rgba(34, 211, 238, 0.14)");
      spotlight.addColorStop(0.38, "rgba(34, 211, 238, 0.035)");
      spotlight.addColorStop(1, "rgba(34, 211, 238, 0)");
      context.fillStyle = spotlight;
      context.fillRect(0, 0, width, height);

      // A restrained editorial baseline grid, not a decorative card background.
      context.strokeStyle = "rgba(147, 225, 255, 0.06)";
      context.lineWidth = 1;
      const grid = smallScreen ? 80 : 120;
      for (let x = grid; x < width; x += grid) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }
      for (let y = grid; y < height; y += grid) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.stroke();
      }

      dots.forEach((dot, index) => {
        if (!reducedMotion) {
          dot.y -= dot.drift;
          if (dot.y < -0.02) dot.y = 1.02;
        }
        const x = dot.x * width + Math.sin(time * 0.003 + dot.phase) * 12;
        const y = dot.y * height;
        context.beginPath();
        context.arc(x, y, dot.radius, 0, Math.PI * 2);
        context.fillStyle = index % 7 === 0 ? "rgba(103, 232, 249, 0.75)" : "rgba(186, 230, 253, 0.22)";
        context.fill();
      });

      context.fillStyle = "rgba(0, 0, 0, 0.18)";
      context.fillRect(0, 0, width, height);
      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    render();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 -z-10 pointer-events-none" />;
}