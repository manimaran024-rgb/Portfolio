import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 md:p-12 relative overflow-hidden"
        >
          {/* Decorative glowing orb */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/20 rounded-full blur-[50px]"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-offwhite flex items-center gap-3">
            <span className="text-primary">&lt;</span>
            About Me
            <span className="text-primary">/&gt;</span>
          </h2>
          
          <p className="text-gray-300 text-lg leading-relaxed">
            Enthusiastic B.Tech Information Technology student passionate about Java, Full Stack Development, React, Firebase, and problem-solving. Always eager to learn new technologies and build real-world software solutions. 
            I thrive in environments where I can leverage my skills to create modern, responsive, and user-centric web applications.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
