import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

const Education = () => {
  const educationData = [
    {
      id: 1,
      institution: "Nandha Engineering College",
      degree: "B.Tech Information Technology",
      score: "CGPA: 8.1",
      year: "2023 - 2027"
    },
    {
      id: 2,
      institution: "Government Higher Secondary School",
      degree: "Higher Secondary (12th)",
      score: "83%",
      year: "2022 - 2023"
    },
    {
      id: 3,
      institution: "Municipal High School",
      degree: "Secondary (10th)",
      score: "100%",
      year: "2020 - 2021"
    }
  ];

  return (
    <section id="education" className="py-20 px-4 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-offwhite"
        >
          <span className="text-primary mr-2">#</span>Education
        </motion.h2>

        <div className="relative border-l-2 border-primary/30 ml-3 md:ml-6 space-y-12">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative pl-8 md:pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[17px] top-1 h-8 w-8 rounded-full bg-navy border-2 border-primary flex items-center justify-center shadow-[0_0_10px_rgba(20,184,166,0.5)]">
                <FaGraduationCap className="text-primary text-sm" />
              </div>

              {/* Content Card */}
              <div className="glass p-6 rounded-xl glass-hover">
                <h3 className="text-xl font-bold text-offwhite mb-1">{edu.institution}</h3>
                <h4 className="text-primary font-medium mb-2">{edu.degree}</h4>
                <div className="flex justify-between items-center text-gray-400 text-sm">
                  <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">{edu.score}</span>
                  <span>{edu.year}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
