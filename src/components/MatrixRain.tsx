'use client';

import { useEffect, useRef } from 'react';

interface MatrixRainProps {
  className?: string;
}

export default function MatrixRain({ className = '' }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Matrix characters (mix of katakana, numbers, and symbols)
    const matrixChars = '01ﾀﾂﾃﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>?'.split('');
    
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    
    // Array to store the y-position of each drop
    const drops: number[] = [];
    
    // Initialize drops
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100; // Start drops at random positions above screen
    }

    const draw = () => {
      // Semi-transparent black background for trail effect
      ctx.fillStyle = 'rgba(10, 14, 20, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff41'; // Matrix green
      ctx.font = `${fontSize}px JetBrains Mono, monospace`;
      ctx.textAlign = 'start';

      // Draw the characters
      for (let i = 0; i < drops.length; i++) {
        // Pick a random character
        const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        
        // Calculate position
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Add glow effect for leading character
        ctx.shadowColor = '#00ff41';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#00ff41';
        
        // Draw the character
        ctx.fillText(char, x, y);

        // Add dimmer trailing characters
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(0, 255, 65, 0.7)';
        
        // Draw 3-5 trailing characters with decreasing opacity
        for (let j = 1; j <= 4; j++) {
          const trailY = y - (j * fontSize);
          if (trailY > 0) {
            ctx.fillStyle = `rgba(0, 255, 65, ${0.7 - (j * 0.15)})`;
            const trailChar = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            ctx.fillText(trailChar, x, trailY);
          }
        }

        // Reset the drop to top after it crosses the screen
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        
        // Move the drop down
        drops[i]++;
      }
    };

    // Animation loop
    const animationId = setInterval(draw, 50);

    return () => {
      clearInterval(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 pointer-events-none ${className}`}
      style={{ 
        background: 'linear-gradient(180deg, #0a0e14 0%, #0d1421 50%, #0a0e14 100%)',
        zIndex: 1
      }}
    />
  );
}