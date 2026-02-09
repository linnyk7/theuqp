"use client";

import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

const MatrixBackground = ({ className }: { className?: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const columns = Math.floor(width / 20);
    const y_pos = Array(columns).fill(0).map(() => Math.random() * height);
    const text = 'QP';

    const draw = () => {
      context.fillStyle = 'rgba(1, 1, 18, 0.05)';
      context.fillRect(0, 0, width, height);

      context.fillStyle = 'hsl(var(--primary))'; 
      context.font = '15pt monospace';
      context.shadowColor = 'hsl(var(--primary))';
      context.shadowBlur = 8;

      y_pos.forEach((y, index) => {
        const x = index * 20;
        context.fillText(text, x, y);

        if (y > height + Math.random() * 100) {
          y_pos[index] = 0;
        } else {
          y_pos[index] = y + 20;
        }
      });
    };

    const intervalId = setInterval(draw, 60);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(intervalId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={cn("fixed top-0 left-0 w-full h-full -z-10 bg-background", className)} />;
};

export default MatrixBackground;
