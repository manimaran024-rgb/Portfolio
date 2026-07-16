import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "Placement Assistant",
      description: "A comprehensive platform to streamline the placement process for students and administrators.",
      features: [
        "Job Notifications",
        "Aptitude Tests",
        "Resume Guidance",
        "Performance Tracking",
        "Admin Dashboard"
      ],
      tech: ["React", "Firebase", "Tailwind CSS"],
      github: "#",
      demo: "#"
    },
    {
      title: "Medical Laboratory Management System",
      description: "A robust system to manage medical laboratory operations, from patient registration to report generation.",
      features: [
        "Patient Dashboard",
        "Report Generation",
        "Billing System",
        "Firebase Authentication",
        "Role Based Login",
        "Staff Management"
      ],
      tech: ["Java", "SQL", "Firebase"],
      github: "#",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center text-offwhite"
        >
          Featured <span className="text-primary text-gradient">Projects</span>
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="glass rounded-2xl overflow-hidden group hover:-translate-y-2 transition-all duration-300"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-navy to-primary/20 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors"></div>
                <h3 className="text-2xl font-bold text-offwhite/50 group-hover:scale-110 transition-transform duration-500">
                  {project.title.split(' ')[0]} Showcase
                </h3>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-offwhite mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-6">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-primary font-medium mb-2 text-sm uppercase tracking-wider">Key Features</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-gray-300 text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-mint"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full border border-primary/20">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a 
                    href={project.demo} 
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-primary to-mint text-navy font-semibold rounded-lg hover:shadow-[0_0_15px_rgba(20,184,166,0.4)] transition-shadow"
                  >
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-transparent text-offwhite font-medium rounded-lg border border-gray-600 hover:border-primary hover:text-primary transition-colors"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
