import { motion } from "framer-motion";
import { FaJava, FaHtml5, FaCss3Alt, FaReact, FaGithub } from "react-icons/fa";
import { SiFirebase, SiMysql } from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { BiCodeBlock } from "react-icons/bi"; // For Full Stack

const Skills = () => {
  const skills = [
    { name: "Java", icon: <FaJava />, color: "text-[#f89820]" },
    { name: "HTML", icon: <FaHtml5 />, color: "text-[#E34F26]" },
    { name: "CSS", icon: <FaCss3Alt />, color: "text-[#1572B6]" },
    { name: "SQL", icon: <SiMysql />, color: "text-[#4479A1]" },
    { name: "React", icon: <FaReact />, color: "text-[#61DAFB]" },
    { name: "Firebase", icon: <SiFirebase />, color: "text-[#FFCA28]" },
    { name: "Git", icon: <FaGithub />, color: "text-white" },
    { name: "VS Code", icon: <VscVscode />, color: "text-[#007ACC]" },
    { name: "Full Stack", icon: <BiCodeBlock />, color: "text-primary" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section id="skills" className="py-20 px-4 relative z-10">
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-offwhite"
        >
          <span className="text-primary mr-2">&lt;</span>
          Technical Skills
          <span className="text-primary ml-2">/&gt;</span>
        </motion.h2>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 justify-center items-center"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="group relative flex flex-col items-center justify-center p-6 glass rounded-2xl glass-hover cursor-pointer"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-primary/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
              
              <div className={`text-5xl mb-4 z-10 ${skill.color} drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]`}>
                {skill.icon}
              </div>
              <p className="text-offwhite font-medium z-10 group-hover:text-primary transition-colors">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
