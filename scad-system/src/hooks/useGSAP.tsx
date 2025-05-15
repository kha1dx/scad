import { useCallback, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollDirection } from "./use-scroll-direction";

// Register GSAP plugins if not already
if (!gsap.registerPlugin) {
  gsap.registerPlugin(ScrollTrigger);
}

// Ensure ScrollTrigger is registered
gsap.registerPlugin(ScrollTrigger);

export function useGSAP() {
  const [gsapAvailable] = useState(true);

  // GSAP is now directly imported, so it's always available

  // Handle scroll reversal for animations
  const handleScrollReversal = useCallback(
    (timeline: any, scrollDirection: ScrollDirection) => {
      if (!gsapAvailable) return;

      // When scroll direction changes, adjust the playback
      if (scrollDirection === "up") {
        timeline.reversed(true);
      } else {
        timeline.reversed(false);
      }
    },
    [gsapAvailable]
  );

  // Initialize all scroll animations
  const initializeScrollAnimations = useCallback(() => {
    if (!gsapAvailable) return;

    // Global animation settings
    gsap.utils.toArray<HTMLElement>("[data-section]").forEach((section) => {
      // Set up scroll trigger for each section
      ScrollTrigger.create({
        trigger: section,
        start: "top bottom-=100",
        end: "bottom top+=100",
        toggleActions: "play none none reverse",
        preventOverlaps: true,
        fastScrollEnd: true,
      });
    });

    // Hero section animations
    gsap.from('[data-animation="fade-in-left"]', {
      x: -50,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: '[data-section="hero"]',
        start: "top 80%",
        end: "bottom top",
      },
    });

    gsap.from('[data-animation="scale-in"]', {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      scrollTrigger: {
        trigger: '[data-section="hero"]',
        start: "top 80%",
        end: "bottom top",
      },
    });

    gsap.from('[data-animation="fade-in-up-delayed"]', {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: {
        trigger: '[data-section="hero"]',
        start: "top 80%",
        end: "bottom top",
      },
    });

    // Add keyframe animation for the CTA gradient border
    gsap.to(".cta-border", {
      backgroundPosition: "100% 0%",
      duration: 6,
      ease: "none",
      repeat: -1,
      yoyo: true,
    });
  }, [gsapAvailable]);

  return {
    gsapAvailable,
    handleScrollReversal,
    initializeScrollAnimations,
  };
}
