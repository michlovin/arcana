import { useEffect } from "react";

export function useStarsCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext("2d");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let animationFrame = 0;
    let stars = [];
    let width = 0;
    let height = 0;

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      stars = Array.from({ length: 140 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.2 + 0.2,
        alpha: Math.random(),
        delta: (Math.random() * 0.008 + 0.002) * (Math.random() < 0.5 ? 1 : -1),
        speed: Math.random() * 0.12 + 0.03,
      }));
    };

    const paintStars = (animate) => {
      context.clearRect(0, 0, width, height);

      stars.forEach((star) => {
        if (animate) {
          star.alpha = Math.max(0.08, Math.min(1, star.alpha + star.delta));

          if (star.alpha >= 1 || star.alpha <= 0.08) {
            star.delta *= -1;
          }

          star.y = (star.y + star.speed) % height;
        }

        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(220,210,255,${star.alpha})`;
        context.fill();
      });
    };

    const draw = () => {
      paintStars(true);
      animationFrame = window.requestAnimationFrame(draw);
    };

    resize();

    if (prefersReducedMotion.matches) {
      paintStars(false);
    } else {
      draw();
    }

    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, [canvasRef]);
}
