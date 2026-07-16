import { motion } from "framer-motion";
import { useRef, useState } from "react";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Replace these with your actual EmailJS IDs
    // emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form.current, 'YOUR_PUBLIC_KEY')
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus("success");
      e.target.reset();
      
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 1500); // Simulated delay for demo
  };

  const contactInfo = [
    { icon: <FaPhoneAlt />, title: "Phone", value: "6379045099" },
    { icon: <FaEnvelope />, title: "Email", value: "manimaranmani024@gmail.com" },
    { icon: <FaMapMarkerAlt />, title: "Location", value: "Tiruppur, Tamil Nadu" },
  ];

  return (
    <section id="contact" className="py-20 px-4 relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-16 text-center text-offwhite"
        >
          Get In <span className="text-mint">Touch</span>
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex-1 space-y-8"
          >
            <h3 className="text-2xl font-bold text-offwhite mb-6">Contact Information</h3>
            <p className="text-gray-400 mb-8">
              Feel free to reach out for collaborations, job opportunities, or just to say hi!
            </p>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-primary text-xl">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-gray-400 text-sm">{info.title}</h4>
                    <p className="text-offwhite font-medium">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-offwhite hover:text-primary hover:-translate-y-1 transition-all">
                <FaGithub className="text-xl" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full glass flex items-center justify-center text-offwhite hover:text-[#0077b5] hover:-translate-y-1 transition-all">
                <FaLinkedin className="text-xl" />
              </a>
              <a href="mailto:manimaranmani024@gmail.com" className="w-12 h-12 rounded-full glass flex items-center justify-center text-offwhite hover:text-mint hover:-translate-y-1 transition-all">
                <FaEnvelope className="text-xl" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex-1 glass p-8 rounded-2xl relative"
          >
            {/* Form floating blob background */}
            <div className="absolute -z-10 top-10 right-10 w-32 h-32 bg-primary/20 rounded-full blur-[40px]"></div>

            <form ref={form} onSubmit={sendEmail} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-primary font-medium">Your Name</label>
                  <input 
                    type="text" 
                    name="user_name"
                    required
                    className="w-full bg-navy/50 border border-gray-700 rounded-lg px-4 py-3 text-offwhite focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-primary font-medium">Your Email</label>
                  <input 
                    type="email" 
                    name="user_email"
                    required
                    className="w-full bg-navy/50 border border-gray-700 rounded-lg px-4 py-3 text-offwhite focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                    placeholder="name@example.com"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm text-primary font-medium">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  className="w-full bg-navy/50 border border-gray-700 rounded-lg px-4 py-3 text-offwhite focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="Job Opportunity"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm text-primary font-medium">Message</label>
                <textarea 
                  name="message"
                  required
                  rows="4"
                  className="w-full bg-navy/50 border border-gray-700 rounded-lg px-4 py-3 text-offwhite focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="Your message here..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-primary to-mint text-navy font-bold rounded-lg flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(20,184,166,0.4)] transition-all disabled:opacity-70"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <FaPaperPlane />
                  </>
                )}
              </button>
              
              {submitStatus === "success" && (
                <p className="text-mint text-center text-sm font-medium">Message sent successfully!</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
