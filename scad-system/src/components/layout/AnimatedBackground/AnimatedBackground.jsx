import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

const BackgroundContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
  background: linear-gradient(to bottom right, #0f172a, #1e293b);
`;

const Canvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;
`;

const AnimatedBackground = ({ isLoginPage = false }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas dimensions with higher resolution for retina displays
    const setCanvasDimensions = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.scale(dpr, dpr);
    };

    // Initial setup
    setCanvasDimensions();
    window.addEventListener('resize', setCanvasDimensions);

    // Create particles
    const particlesArray = [];
    const numberOfParticles = 60; // Reduced for cleaner look
    
    // Modern, professional color palette with subtle tones
    const colors = [
      { r: 59, g: 130, b: 246 },   // Blue-500
      { r: 99, g: 102, b: 241 },   // Indigo-500
      { r: 79, g: 70, b: 229 },    // Indigo-600
      { r: 16, g: 185, b: 129 },   // Emerald-500
      { r: 6, g: 182, b: 212 }     // Cyan-500
    ];

    class Particle {
      constructor() {
        // Distribute particles more evenly across the canvas
        this.x = Math.random() * canvas.width / window.devicePixelRatio;
        this.y = Math.random() * canvas.height / window.devicePixelRatio;
        
        // More consistent size distribution for cleaner look
        this.size = Math.random() < 0.9 ? Math.random() * 1.2 + 0.6 : Math.random() * 2 + 1.5;
        
        // Even slower, more subtle movement for professional appearance
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = Math.random() * 0.2 - 0.1;
        
        // Select a random color from our refined palette with lower opacity
        const colorIndex = Math.floor(Math.random() * colors.length);
        const color = colors[colorIndex];
        const opacity = this.size > 1.5 ? 0.5 : (Math.random() * 0.2 + 0.1);
        this.color = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
        
        // Subtle glow effect only for larger particles
        this.glow = this.size > 1.5;

        // Original position for mouse interaction effects
        this.originalX = this.x;
        this.originalY = this.y;
        this.density = (Math.random() * 20) + 1;

        // Simplified shapes - mostly circles for clean look with occasional square
        this.isCircle = Math.random() < 0.85; // 85% chance to be a circle
        this.isSquare = !this.isCircle; // 15% chance to be a square
      }

      update(mousePosition) {
        // Normal movement - more subtle
        this.x += this.speedX;
        this.y += this.speedY;

        // Refined mouse interaction with gentler effect
        if (mousePosition) {
          const dx = mousePosition.x - this.x;
          const dy = mousePosition.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          
          // Increased max distance for subtler effect
          const maxDistance = 120;
          const force = (maxDistance - distance) / maxDistance * 0.8; // Reduced strength
          
          if (distance < maxDistance) {
            this.x -= forceDirectionX * force;
            this.y -= forceDirectionY * force;
          }
        }

        // Smoother edge handling - wrap around instead of bounce for cleaner look
        if (this.x > canvas.width / window.devicePixelRatio) {
          this.x = 0;
        } else if (this.x < 0) {
          this.x = canvas.width / window.devicePixelRatio;
        }
        
        if (this.y > canvas.height / window.devicePixelRatio) {
          this.y = 0;
        } else if (this.y < 0) {
          this.y = canvas.height / window.devicePixelRatio;
        }
      }

      draw() {
        ctx.fillStyle = this.color;
        
        // Add subtle glow effect for larger particles
        if (this.glow) {
          ctx.shadowBlur = this.size * 2;
          ctx.shadowColor = this.color;
        }
        
        if (this.isSquare) {
          // Draw square with slightly rounded corners for modern look
          const size = this.size * 1.8;
          ctx.beginPath();
          ctx.roundRect(this.x - size/2, this.y - size/2, size, size, this.size/3);
          ctx.fill();
        } else {
          // Draw circle
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // Reset shadow
        if (this.glow) {
          ctx.shadowBlur = 0;
          ctx.shadowColor = 'transparent';
        }
      }
    }

    const init = () => {
      particlesArray.length = 0; // Clear array if re-initializing
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    init();

    // Draw connecting lines between particles - refined for professional network visualization
    const connect = () => {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // Reduced connection distance for cleaner network effect
          const maxDistance = 120;
          
          if (distance < maxDistance) {
            // More subtle opacity transition with lower max opacity
            const opacityValue = (1 - (distance / maxDistance)) * 0.15;
            
            // More professional line appearance
            const gradient = ctx.createLinearGradient(
              particlesArray[a].x, particlesArray[a].y,
              particlesArray[b].x, particlesArray[b].y
            );
            
            // Extract colors from particles for gradient
            const colorA = particlesArray[a].color.replace('rgba(', '').replace(')', '').split(',');
            const colorB = particlesArray[b].color.replace('rgba(', '').replace(')', '').split(',');
            
            gradient.addColorStop(0, `rgba(${colorA[0]}, ${colorA[1]}, ${colorA[2]}, ${opacityValue})`);
            gradient.addColorStop(1, `rgba(${colorB[0]}, ${colorB[1]}, ${colorB[2]}, ${opacityValue})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.4; // Thinner lines for cleaner look
            
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };

    // Mouse interaction
    let mousePosition = {
      x: null,
      y: null
    };

    window.addEventListener('mousemove', (event) => {
      mousePosition.x = event.x;
      mousePosition.y = event.y;
    });
    
    // Reset mouse position when inactive
    window.addEventListener('mouseout', () => {
      mousePosition.x = undefined;
      mousePosition.y = undefined;
    });
    
    // Add subtle geometric background elements
    const drawBackgroundShapes = () => {
      // Draw a few larger geometric shapes in the background
      for (let i = 0; i < 3; i++) { // Reduced number for cleaner look
        const x = Math.random() * canvas.width / window.devicePixelRatio;
        const y = Math.random() * canvas.height / window.devicePixelRatio;
        const size = Math.random() * 150 + 100; // Larger shapes for subtle background elements
        
        // Random rotation
        const rotation = Math.random() * Math.PI * 2;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // More modern shapes with very subtle appearance
        const shapeType = Math.floor(Math.random() * 2);
        
        // Even lower opacity for more subtle background
        ctx.fillStyle = `rgba(59, 130, 246, 0.015)`;
        ctx.strokeStyle = `rgba(16, 185, 129, 0.02)`;
        ctx.lineWidth = 0.5;
        
        if (shapeType === 0) {
          // Modern rounded rectangle
          const width = size * 1.4;
          const height = size * 0.8;
          const radius = size * 0.2;
          
          ctx.beginPath();
          ctx.roundRect(-width/2, -height/2, width, height, radius);
          ctx.fill();
          ctx.stroke();
        } else {
          // Circle or ellipse
          ctx.beginPath();
          ctx.ellipse(0, 0, size/2, size/1.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        
        ctx.restore();
      }
    };
    
    // Draw background shapes once at the beginning
    drawBackgroundShapes();

    // Animation loop with performance optimizations and improved aesthetics
    const animate = () => {
      // More subtle fade effect for smoother transitions
      ctx.fillStyle = 'rgba(15, 23, 42, 0.15)'; // Tailwind slate-900 with low opacity
      ctx.fillRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);
            
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update(mousePosition);
        particlesArray[i].draw();
      }
      
      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Additional periodic randomization for subtle dynamic feel
    const randomizeParticles = () => {
      particlesArray.forEach(particle => {
        // Very small chance to change direction for more stable appearance
        if (Math.random() < 0.03) {
          particle.speedX = Math.random() * 0.2 - 0.1;
          particle.speedY = Math.random() * 0.2 - 0.1;
        }
      });
    };

    const randomizeInterval = setInterval(randomizeParticles, 5000); // Less frequent randomization

    // Cleanup
    return () => {
      window.removeEventListener('resize', setCanvasDimensions);
      window.removeEventListener('mousemove', () => {});
      window.removeEventListener('mouseout', () => {});
      clearInterval(randomizeInterval);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <BackgroundContainer isLoginPage={isLoginPage}>
      <Canvas ref={canvasRef} />
    </BackgroundContainer>
  );
};

export default AnimatedBackground;