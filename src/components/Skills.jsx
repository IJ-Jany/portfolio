import { motion } from "framer-motion";

const skillsData = {
  Frontend: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "React", "DaisyUI"],
  Backend: ["Node.js", "Express", "Firebase", "Stripe"],
  Tools: ["Git", "GitHub", "Vercel", "Surge", "Recharts", "TanStack Query", "Axios", "Postman"],
};

function Skills() {
  return (
    <section id="skills" className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        My Skills
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {Object.keys(skillsData).map((category, idx) => (
          <motion.div
            key={category}
            className="bg-white p-6 rounded-2xl shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-6 text-blue-600">{category}</h3>
            
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {skillsData[category].map((skill) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-200 text-blue-700 rounded-full text-sm font-medium shadow-sm cursor-default"
                  whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;

