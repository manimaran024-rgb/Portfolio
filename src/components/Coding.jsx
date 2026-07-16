import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";

// A custom counter component that uses framer-motion
// This is fully compatible with React 19, unlike older libraries that use deprecated defaultProps.
const Counter = ({ from = 0, to, duration = 2.5, inView }) => {
  const count = useMotionValue(from);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: duration });
      return () => controls.stop();
    }
  }, [inView, count, to, duration]);

  return <motion.span>{rounded}</motion.span>;
};

const Coding = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const stats = [
    { label: "LeetCode Problems", value: 150, suffix: "+" },
    { label: "Java Projects", value: 10, suffix: "+" },
    { label: "DSA Concepts Mastered", value: 50, suffix: "+" },
    { label: "Hours of Problem Solving", value: 500, suffix: "+" },
  ];

  return (
    <section id="coding" className="py-20 px-4 relative z-10 bg-primary/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-3xl p-10 text-center relative overflow-hidden"
        >
          {/* Decorative background elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-offwhite">
            Coding <span className="text-mint">Profile</span>
          </h2>

          <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2 drop-shadow-[0_0_10px_rgba(20,184,166,0.3)]">
                  {inView ? (
                    <Counter to={stat.value} duration={2.5} inView={inView} />
                  ) : (
                    "0"
                  )}
                  {stat.suffix}
                </div>
                <p className="text-gray-400 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-primary/20 flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-navy rounded-full text-primary border border-primary/30 shadow-[0_0_10px_rgba(20,184,166,0.1)]">Java</span>
            <span className="px-4 py-2 bg-navy rounded-full text-mint border border-mint/30 shadow-[0_0_10px_rgba(45,212,191,0.1)]">DSA</span>
            <span className="px-4 py-2 bg-navy rounded-full text-accent border border-accent/30 shadow-[0_0_10px_rgba(153,246,228,0.1)]">Problem Solving</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Coding;
