import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';


gsap.registerPlugin(ScrollTrigger);

const CTASection = ({ onLoginClick, onCompanyRegisterClick }) => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    // Update window size
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight,
    });

    const section = sectionRef.current;
    const content = contentRef.current;

    if (section && content) {
      gsap.fromTo(
        content,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: section,
            start: "top bottom-=200",
            end: "center center",
            scrub: 1,
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [contentRef, sectionRef]);

  return (
    <section
      ref={sectionRef}
      className="min-h-[60vh] bg-gray-900 py-20 px-4 relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-blue-500 opacity-30"
            initial={{
              x: Math.random() * windowSize.width,
              y: Math.random() * windowSize.height,
            }}
            animate={{
              y: [
                Math.random() * windowSize.height,
                Math.random() * windowSize.height,
              ],
              x: [
                Math.random() * windowSize.width,
                Math.random() * windowSize.width,
              ],
            }}
            transition={{
              duration: 10 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div
        ref={contentRef}
        className="container mx-auto text-center relative z-10 max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-r from-blue-900/70 to-purple-900/70 backdrop-blur-xl rounded-3xl p-10 border border-indigo-500/30 shadow-2xl"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Ready to Transform Your Internship Experience?
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Whether you're a student seeking opportunities or a company looking
            for talent, the GUC Internship Portal is your gateway to success.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#3B82F6" }}
              className="px-8 py-4 bg-blue-600 rounded-full font-medium text-lg hover:shadow-lg transition-all text-white"
              onClick={() => navigate('/login')}
            >
              Login
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#8B5CF6" }}
              className="px-8 py-4 bg-purple-600 rounded-full font-medium text-lg hover:shadow-lg transition-all text-white"
              onClick={() => navigate('/company-register')}            
            >
              Register as a Company.
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
