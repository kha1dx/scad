import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

const AnimationContainer = ({ className }) => {
  const containerRef = useRef(null);
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Check if Three.js is available
    if (!THREE) {
      console.error('Three.js is not loaded');
      return;
    }

    // Store a reference to the current value of containerRef
    const currentContainer = containerRef.current;

    // Setup scene
    const scene = new THREE.Scene();
    
    // Setup camera
    const camera = new THREE.PerspectiveCamera(
      75, 
      window.innerWidth / window.innerHeight, 
      0.1, 
      1000
    );
    camera.position.z = 5;
    
    // Setup renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    
    // Add renderer to DOM
    if (currentContainer) {
      currentContainer.appendChild(renderer.domElement);
    }
    
    // Create the network particle system
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1000;
    
    const posArray = new Float32Array(particlesCount * 3);
    
    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 10;
    }
    
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Create a circular texture for particles
    const particleTexture = new THREE.Texture();
    
    // Create a canvas to draw the circle
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const context = canvas.getContext('2d');
    
    // Draw a white circle on the canvas
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = canvas.width / 2;
    
    context.beginPath();
    context.arc(centerX, centerY, radius, 0, 2 * Math.PI, false);
    context.fillStyle = 'white';
    context.fill();
    
    // Update the texture with the canvas content
    particleTexture.image = canvas;
    particleTexture.needsUpdate = true;
    
    // Updated tech colors - blue shades with circular texture
    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.03,
      map: particleTexture,
      color: new THREE.Color('#4285F4'), // Google blue
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    // Create particles
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    
    // Connection lines
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0x0F9D58, // Google green
      transparent: true,
      opacity: 0.3,
      linewidth: 1
    });
    
    // Create connection network nodes (key positions)
    const networkNodes = [];
    for (let i = 0; i < 20; i++) {
      networkNodes.push(new THREE.Vector3(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 8
      ));
    }
    
    // Create connection lines between nodes
    const connectionLines = [];
    for (let i = 0; i < networkNodes.length; i++) {
      for (let j = i + 1; j < networkNodes.length; j++) {
        // Only create lines between nodes that are "close" to each other
        if (networkNodes[i].distanceTo(networkNodes[j]) < 3) {
          const lineGeometry = new THREE.BufferGeometry().setFromPoints([
            networkNodes[i],
            networkNodes[j]
          ]);
          const line = new THREE.Line(lineGeometry, lineMaterial);
          scene.add(line);
          connectionLines.push({
            line,
            start: i,
            end: j
          });
        }
      }
    }
    
    // Create tech symbols
    const createSymbol = (text, x, y, z) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const context = canvas.getContext('2d');
      context.fillStyle = '#FFFFFF';
      context.fillRect(0, 0, 256, 256);
      
      context.font = '180px Arial';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = '#DB4437'; // Google red
      context.fillText(text, 128, 128);
      
      const texture = new THREE.CanvasTexture(canvas);
      const material = new THREE.SpriteMaterial({ 
        map: texture,
        transparent: true,
        opacity: 0.8
      });
      
      const sprite = new THREE.Sprite(material);
      sprite.position.set(x, y, z);
      sprite.scale.set(0.5, 0.5, 0.5);
      scene.add(sprite);
      
      return sprite;
    };
    
    // Add tech symbols
    const symbols = [
      createSymbol('{', -2, 1, -1),
      createSymbol('}', 2, -1, -2),
      createSymbol('<', 0, -2, -3),
      createSymbol('>', 3, 2, -2),
      createSymbol('/', -3, -2, -1),
      createSymbol('*', 1, 3, -2)
    ];
    
    // Add floating "company" or "opportunity" nodes
    const addOpportunityNode = (size, x, y, z) => {
      const geometry = new THREE.IcosahedronGeometry(size, 0);
      const material = new THREE.MeshBasicMaterial({ 
        color: new THREE.Color('#F4B400'), // Google yellow
        wireframe: true,
        transparent: true,
        opacity: 0.7
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      return mesh;
    };
    
    // Create opportunity nodes (representing companies/internships)
    const opportunityNodes = [
      addOpportunityNode(0.3, -2.5, 1.5, -1.5),
      addOpportunityNode(0.25, 2.5, -1.5, -2.5),
      addOpportunityNode(0.4, 0.5, -2.5, -3.5),
      addOpportunityNode(0.35, 3.5, 2.5, -2.5),
      addOpportunityNode(0.3, -3.5, -2.5, -1.5)
    ];
    
    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      
      // Rotate particles
      particlesMesh.rotation.x += 0.0003;
      particlesMesh.rotation.y += 0.0003;
      
      // Animate tech symbols
      symbols.forEach((symbol, index) => {
        const time = Date.now() * 0.001;
        const speed = 0.2 + (index * 0.03);
        symbol.position.y = Math.sin(time * speed) * 0.3 + symbol.position.y * 0.995;
        symbol.position.x = Math.cos(time * speed) * 0.3 + symbol.position.x * 0.995;
        symbol.rotation.z += 0.005;
      });
      
      // Animate opportunity nodes
      opportunityNodes.forEach((node, index) => {
        const time = Date.now() * 0.001;
        const speed = 0.15 + (index * 0.03);
        node.position.y = Math.sin(time * speed) * 0.2 + node.position.y * 0.997;
        node.position.x = Math.cos(time * speed) * 0.2 + node.position.x * 0.997;
        node.rotation.x += 0.01;
        node.rotation.y += 0.01;
      });
      
      // Animate network nodes and update connections
      networkNodes.forEach((node, index) => {
        const time = Date.now() * 0.0005;
        const speed = 0.1 + (index * 0.01);
        node.y = Math.sin(time * speed) * 0.1 + node.y * 0.999;
        node.x = Math.cos(time * speed) * 0.1 + node.x * 0.999;
      });
      
      // Update connection lines
      connectionLines.forEach(conn => {
        conn.line.geometry.setFromPoints([
          networkNodes[conn.start],
          networkNodes[conn.end]
        ]);
        conn.line.geometry.attributes.position.needsUpdate = true;
      });
      
      renderer.render(scene, camera);
    };
    
    animate();
    
    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => {
      if (currentContainer && currentContainer.contains(renderer.domElement)) {
        currentContainer.removeChild(renderer.domElement);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(!isMuted);
    }
  };
  
  // Initialize audio when component mounts
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      // Set volume
      audio.volume = 0.3;
      
      // Try to play audio automatically
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.error('Auto-play was prevented:', error);
          
          // If autoplay is blocked, set up a one-time event listener for user interaction
          const handleUserInteraction = () => {
            audio.play().catch(e => console.error('Play failed:', e));
            document.removeEventListener('click', handleUserInteraction);
          };
          
          document.addEventListener('click', handleUserInteraction);
        });
      }
      
      // Cleanup
      return () => {
        audio.pause();
        audio.currentTime = 0;
      };
    }
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={className} 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        background: 'linear-gradient(to bottom right, #121212, #1E1E1E)'
      }}
    >
      <audio
        ref={audioRef}
        src="/assets/audio/thriller-background.mp3"
        loop
        preload="auto"
      />
      <button
        onClick={toggleMute}
        style={{
          position: 'absolute',
          bottom: '20px',
          right: '20px',
          zIndex: 10,
          background: 'rgba(0, 0, 0, 0.5)',
          border: 'none',
          borderRadius: '50%',
          width: '40px',
          height: '40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: 'white',
          fontSize: '20px'
        }}
      >
        {isMuted ? '🔇' : '🔊'}
      </button>
    </div>
  );
};

export default AnimationContainer;