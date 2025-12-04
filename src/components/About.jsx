import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-white overflow-hidden"
    >
      {/* Background small floating shapes */}
      <motion.div
        className="absolute w-24 h-24 bg-blue-400 rounded-full blur-2xl opacity-20 top-10 left-20"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-20 h-20 bg-purple-400 rounded-full blur-2xl opacity-20 bottom-16 right-16"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        About <span className="text-blue-600">Me</span>
      </motion.h2>

      {/* Card */}
      <motion.div
        className="max-w-3xl mx-auto bg-gray-50 border border-gray-200 p-10 rounded-2xl shadow-lg relative z-10"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Short summary (for recruiters) */}
        <motion.p
          className="text-gray-700 text-lg leading-relaxed text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        >
          I'm a <span className="font-semibold text-blue-600">Web Developer </span> 
           who loves building clean, modern and responsive web interfaces.
          I enjoy working with React, Node.js, Express.js  and intuitive UI design.
          I focus on writing clean code and creating smooth user experiences.
        </motion.p>

        {/* Quick Info Badges */}
      <motion.div
  className="flex justify-center gap-3 mt-8 flex-wrap"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ delay: 0.6, duration: 0.8 }}
  viewport={{ once: true }}
>
  <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium shadow-sm">
    Code Enthusiast
  </span>
  <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium shadow-sm">
    Lifelong Learner
  </span>
  <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium shadow-sm">
    Frontend Explorer
  </span>
  <span className="px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium shadow-sm">
    Curious Mind
  </span>
</motion.div>

      </motion.div>
    </section>
  );
}

export default About;
