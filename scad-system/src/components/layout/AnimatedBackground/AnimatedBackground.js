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
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
`;

const Canvas = styled.canvas`
  display: block;
  width: 100%;
  height: 100%;
`;

const AnimatedBackground = () => {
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
    const numberOfParticles = 80; // Increased for more connections
    
    // Color palette suitable for professional app - more blue/teal focused, no purple
    const colors = [
      { r: 41, g: 128, b: 185 },   // Blue (primary)
      { r: 52, g: 152, b: 219 },   // Light blue
      { r: 26, g: 188, b: 156 },   // Teal
      { r: 22, g: 160, b: 133 }    // Dark teal
    ];

    class Particle {
      constructor() {
        // Distribute particles more evenly
        this.x = Math.random() * canvas.width / window.devicePixelRatio;
        this.y = Math.random() * canvas.height / window.devicePixelRatio;
        
        // Varied sizes but keeping them subtle
        this.size = Math.random() * 1.5 + 1;
        
        // Slower, more subtle movement
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        
        // Select a random color from our professional palette
        const colorIndex = Math.floor(Math.random() * colors.length);
        const color = colors[colorIndex];
        const opacity = Math.random() * 0.5 + 0.2; // More subtle opacity
        this.color = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
        
        // Original position for mouse interaction effects
        this.originalX = this.x;
        this.originalY = this.y;
        this.density = (Math.random() * 30) + 1;
      }

      update(mousePosition) {
        // Normal movement
        this.x += this.speedX;
        this.y += this.speedY;

        // Mouse interaction
        if (mousePosition) {
          const dx = mousePosition.x - this.x;
          const dy = mousePosition.y - this.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          
          // Max distance is 100, force is inversely proportional to distance
          const maxDistance = 100;
          const force = (maxDistance - distance) / maxDistance;
          
          if (distance < maxDistance) {
            this.x -= forceDirectionX * force;
            this.y -= forceDirectionY * force;
          }
        }

        // Bounce off edges with damping for smoother effect
        if (this.x > canvas.width / window.devicePixelRatio || this.x < 0) {
          this.speedX *= -0.95;
          if (Math.abs(this.speedX) < 0.01) {
            this.speedX = Math.random() * 0.4 - 0.2; // Randomize if too slow
          }
        }
        
        if (this.y > canvas.height / window.devicePixelRatio || this.y < 0) {
          this.speedY *= -0.95;
          if (Math.abs(this.speedY) < 0.01) {
            this.speedY = Math.random() * 0.4 - 0.2; // Randomize if too slow
          }
        }
      }

      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      particlesArray.length = 0; // Clear array if re-initializing
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    init();

    // Draw connecting lines between particles - improved for network visualization
    const connect = () => {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          // Increased connection distance for better network effect
          const maxDistance = 150;
          
          if (distance < maxDistance) {
            // Smoother opacity transition
            const opacityValue = 1 - (distance / maxDistance);
            
            // More professional line appearance
            ctx.strokeStyle = `rgba(52, 152, 219, ${opacityValue * 0.15})`;
            ctx.lineWidth = 0.8;
            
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

    // Animation loop with performance optimizations
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);
      
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update(mousePosition);
        particlesArray[i].draw();
      }
      
      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // Additional periodic randomization for dynamic feel
    const randomizeParticles = () => {
      particlesArray.forEach(particle => {
        // Small chance to change direction
        if (Math.random() < 0.05) {
          particle.speedX = Math.random() * 0.4 - 0.2;
          particle.speedY = Math.random() * 0.4 - 0.2;
        }
      });
    };

    const randomizeInterval = setInterval(randomizeParticles, 3000);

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
    <BackgroundContainer>
      <Canvas ref={canvasRef} />
    </BackgroundContainer>
  );
};

export default AnimatedBackground;