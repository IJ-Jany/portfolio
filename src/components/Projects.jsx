import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import projects from "../data/projects";

function Projects() {
  return (
    <section
      id="projects"
      className="py-16 px-6 bg-gray-50 min-h-screen flex flex-col items-center"
    >
      {/* Section Title */}
      <motion.h2
        className="text-4xl font-bold mb-12 text-gray-800"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        My Projects
      </motion.h2>

      {/* Projects Grid */}
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full max-w-6xl">
        {projects.map((proj, index) => (
          <motion.div
            key={proj.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="overflow-hidden">
              <img
                src={proj.image}
                alt={proj.name}
                className="w-full h-48 object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between h-56">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">
                {proj.name}
              </h3>

              <div className="flex flex-wrap gap-2 mb-4">
                {proj.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link to={`/projects/${proj.id}`}>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700 transition">
                  View Details
                </button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
