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

    const text = 'QP';
    const fontSize = 16;
    // Estimate width of "QP" in monospace font and add a little padding
    const columnWidth = fontSize * 1.5; 
    
    let columns: number;
    let drops: number[];
    let intervalId: NodeJS.Timeout;

    const setupAndRun = () => {
      // Clear any existing interval
      if (intervalId) clearInterval(intervalId);

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      columns = Math.floor(canvas.width / columnWidth);
      drops = [];
      for (let i = 0; i < columns; i++) {
        // Start drops at random heights
        drops[i] = 1 + Math.floor(Math.random() * (canvas.height / fontSize));
      }

      const draw = () => {
        // Draw a semi-transparent black rectangle on top of the scene to create the trail effect
        context.fillStyle = 'rgba(1, 1, 18, 0.05)';
        context.fillRect(0, 0, canvas.width, canvas.height);

        // Set styles for the falling text
        context.fillStyle = 'hsl(var(--primary))';
        context.shadowColor = 'hsl(var(--primary))';
        context.shadowBlur = 8;
        context.font = fontSize + 'px monospace';

        // Loop through columns
        for (let i = 0; i < drops.length; i++) {
          // Draw the character
          context.fillText(text, i * columnWidth, drops[i] * fontSize);

          // If the drop has reached the bottom, reset it to the top with a small random chance.
          // This creates a more organic, continuous rain effect.
          if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }

          // Move the drop down
          drops[i]++;
        }
      };
      
      intervalId = setInterval(draw, 45); // ~22fps, good balance
    }

    // Debounced resize handler
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(setupAndRun, 100);
    }

    // Initial setup
    setupAndRun();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
      clearInterval(intervalId);
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={cn("fixed top-0 left-0 w-full h-full -z-10 bg-background", className)} />;
};

export default MatrixBackground;
