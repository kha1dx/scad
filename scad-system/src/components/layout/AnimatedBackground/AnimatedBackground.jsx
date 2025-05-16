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
  background: ${props => props.isLoginPage 
    ? 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' 
    : 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)'};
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
    const numberOfParticles = 80; // Increased for more connections
    
    // Color palette suitable for professional app - more blue/teal focused, no purple
    const colors = [
      { r: 111, g: 66, b: 193 },   // Purple
      { r: 65, g: 88, b: 208 },    // Blue
      { r: 67, g: 97, b: 238 },    // Light blue
      { r: 140, g: 82, b: 255 },   // Bright purple
      { r: 86, g: 180, b: 235 }    // Cyan
    ];

    class Particle {
      constructor() {
        // Distribute particles more evenly
        this.x = Math.random() * canvas.width / window.devicePixelRatio;
        this.y = Math.random() * canvas.height / window.devicePixelRatio;
        
        // Varied sizes with some larger glowing particles
        this.size = Math.random() < 0.8 ? Math.random() * 1.5 + 0.8 : Math.random() * 3 + 2;
        
        // Slower, more subtle movement
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * 0.4 - 0.2;
        
        // Select a random color from our professional palette
        const colorIndex = Math.floor(Math.random() * colors.length);
        const color = colors[colorIndex];
        const opacity = this.size > 2 ? 0.7 : (Math.random() * 0.4 + 0.2);
        this.color = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
        

        // Add glow effect for larger particles
        this.glow = this.size > 2;

        // Original position for mouse interaction effects
        this.originalX = this.x;
        this.originalY = this.y;
        this.density = (Math.random() * 30) + 1;

        // Add shape variation
        this.isTriangle = Math.random() < 0.15; // 15% chance to be a triangle
        this.isSquare = !this.isTriangle && Math.random() < 0.2; // 20% chance to be a square if not triangle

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
        // Add glow effect for larger particles
        if (this.glow) {
          ctx.shadowBlur = this.size * 3;
          ctx.shadowColor = this.color;
        }
        if (this.isTriangle) {
          // Draw triangle
          const height = this.size * 1.5;
          ctx.beginPath();
          ctx.moveTo(this.x, this.y - height/2);
          ctx.lineTo(this.x - height/2, this.y + height/2);
          ctx.lineTo(this.x + height/2, this.y + height/2);
          ctx.closePath();
          ctx.fill();
        } else if (this.isSquare) {
          // Draw square/rectangle
          ctx.fillRect(this.x - this.size, this.y - this.size, this.size * 2, this.size * 2);
        } else {

        ctx.fillStyle = this.color;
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
            const gradient = ctx.createLinearGradient(
              particlesArray[a].x, particlesArray[a].y,
              particlesArray[b].x, particlesArray[b].y
            );
            
            // Extract colors from particles for gradient
            const colorA = particlesArray[a].color.replace('rgba(', '').replace(')', '').split(',');
            const colorB = particlesArray[b].color.replace('rgba(', '').replace(')', '').split(',');
            
            gradient.addColorStop(0, `rgba(${colorA[0]}, ${colorA[1]}, ${colorA[2]}, ${opacityValue * 0.2})`);
            gradient.addColorStop(1, `rgba(${colorB[0]}, ${colorB[1]}, ${colorB[2]}, ${opacityValue * 0.2})`);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.6;
            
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
     // Add geometric background shapes
     const drawBackgroundShapes = () => {
      // Draw a few larger geometric shapes in the background
      for (let i = 0; i < 5; i++) {
        const x = Math.random() * canvas.width / window.devicePixelRatio;
        const y = Math.random() * canvas.height / window.devicePixelRatio;
        const size = Math.random() * 100 + 50;
        
        // Random rotation
        const rotation = Math.random() * Math.PI * 2;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        // Random shape type
        const shapeType = Math.floor(Math.random() * 3);
        
        // Very low opacity
        ctx.fillStyle = `rgba(86, 130, 235, 0.03)`;
        ctx.strokeStyle = `rgba(140, 82, 255, 0.05)`;
        ctx.lineWidth = 1;
        
        if (shapeType === 0) {
          // Triangle
          ctx.beginPath();
          ctx.moveTo(0, -size/2);
          ctx.lineTo(-size/2, size/2);
          ctx.lineTo(size/2, size/2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (shapeType === 1) {
          // Rectangle
          ctx.fillRect(-size/2, -size/2, size, size);
          ctx.strokeRect(-size/2, -size/2, size, size);
        } else {
          // Pentagon
          ctx.beginPath();
          const sides = 5;
          for (let j = 0; j < sides; j++) {
            const angle = (j * 2 * Math.PI / sides) - Math.PI/2;
            const px = Math.cos(angle) * size/2;
            const py = Math.sin(angle) * size/2;
            if (j === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
        
        ctx.restore();
      }
    };
    
    // Draw background shapes once at the beginning
    drawBackgroundShapes();

    // Animation loop with performance optimizations
    const animate = () => {
      ctx.fillStyle = 'rgba(15, 12, 41, 0.2)';
      ctx.fillRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);
            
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
    <BackgroundContainer isLoginPage={isLoginPage}>
      <Canvas ref={canvasRef} />
    </BackgroundContainer>
  );
};

export default AnimatedBackground;