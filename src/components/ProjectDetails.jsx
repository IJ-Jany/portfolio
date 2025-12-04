import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";
import { motion } from "framer-motion";

function ProjectDetails() {
  const { id } = useParams();
  const project = projects.find((proj) => proj.id === parseInt(id));

  if (!project) {
    return (
      <div className="text-center py-16 text-xl font-semibold">
        Project not found!
        <br />
        <Link to="/projects" className="text-blue-600 underline mt-4 inline-block">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <section className="py-16 px-6 bg-gray-50 min-h-screen flex flex-col items-center">
      {/* ====== Project Title ====== */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-6 text-gray-800"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {project.name}
      </motion.h2>

      {/* ====== Project Image ====== */}
      <motion.img
        src={project.image}
        alt={project.name}
        className="rounded-3xl shadow-2xl mb-8 w-full max-w-3xl object-cover"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />

      {/* ====== Tech Stack ====== */}
      <motion.div
        className="flex flex-wrap gap-3 mb-6 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 bg-gradient-to-r from-blue-200 via-purple-200 to-green-200 text-gray-800 rounded-full font-medium shadow-md text-sm"
          >
            {tech}
          </span>
        ))}
      </motion.div>

      {/* ====== Description ====== */}
      <motion.p
        className="text-center md:text-left max-w-3xl mb-6 text-gray-700 text-lg leading-relaxed"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        {project.description}
      </motion.p>

      {/* ====== Challenges & Improvements ====== */}
      <motion.div
        className="max-w-3xl mb-6 space-y-3 text-gray-700 text-base"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p><strong>Challenges:</strong> {project.challenges}</p>
        <p><strong>Improvements:</strong> {project.improvements}</p>
      </motion.div>

      {/* ====== Links ====== */}
      <motion.div
        className="flex flex-wrap gap-6 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <a
          href={project.liveLink}
          target="_blank"
          className="px-6 py-3 bg-blue-600 text-white rounded-full font-semibold shadow-lg hover:bg-blue-700 transition"
        >
          Live Project
        </a>

        <a
          href={project.githubLink}
          target="_blank"
          className="px-6 py-3 bg-gray-800 text-white rounded-full font-semibold shadow-lg hover:bg-gray-900 transition"
        >
          GitHub Repo
        </a>
      </motion.div>

      {/* ====== Back Button ====== */}
      <motion.div
        className="mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        
      </motion.div>
    </section>
  );
}

export default ProjectDetails;
