import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaDownload, FaEnvelope } from "react-icons/fa";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-4 pt-20">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 flex flex-col items-center"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-primary text-xl font-medium tracking-wide mb-2"
          >
            Hello, I'm
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-5xl md:text-7xl font-bold mb-4 text-offwhite"
          >
            MANIMARAN M
          </motion.h1>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-2xl md:text-4xl font-semibold mb-6 text-gradient h-12"
          >
            <Typewriter
              words={['Software Developer', 'Java Specialist', 'Full Stack Developer', 'React Enthusiast']}
              loop={true}
              cursor
              cursorStyle='_'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-gray-400 text-lg mb-8 max-w-2xl"
          >
            Java | Full Stack Developer | React | Firebase
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center"
          >
            <a 
              href="/resume.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3 bg-primary/10 text-primary border border-primary/50 rounded-full hover:bg-primary hover:text-navy hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all duration-300 font-medium"
            >
              <FaDownload /> Download Resume
            </a>
            <a 
              href="#contact" 
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary to-mint text-navy rounded-full hover:shadow-[0_0_20px_rgba(45,212,191,0.5)] transition-all duration-300 font-medium hover:scale-105"
            >
              <FaEnvelope /> Contact Me
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
