import { motion } from "framer-motion";

function Education() {
  return (
    <section id="education" className="py-16 px-6 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Education
      </h2>

      <motion.div
        className="max-w-3xl mx-auto bg-gray-50 rounded-xl shadow-lg p-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="flex items-start space-x-4">
          {/* Timeline Dot */}
          <div className="w-4 h-4 bg-blue-600 rounded-full mt-2"></div>

          {/* Education Content */}
          <div>
            <h3 className="text-xl font-semibold text-gray-800">
              BSc in Computer Science & Engineering
            </h3>
            <p className="text-gray-600 mt-1">XYZ University, 2021 – 2025</p>
            <p className="text-gray-600 mt-2 text-sm">
              Completed undergraduate studies in Computer Science & Engineering.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Education;
