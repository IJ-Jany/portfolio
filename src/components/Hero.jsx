import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center px-6 pt-28 overflow-hidden"
    >
      {/* ========================
          FLOATING ROUND OBJECTS
      ======================== */}

      {/* Top Left Circle */}
      <motion.div
        className="absolute w-48 h-48 bg-blue-300 rounded-full blur-3xl opacity-30 top-10 left-6"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      {/* Top Right Circle */}
      <motion.div
        className="absolute w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-30 top-24 right-10"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      {/* Bottom Left Circle */}
      <motion.div
        className="absolute w-56 h-56 bg-purple-300 rounded-full blur-3xl opacity-25 bottom-10 left-20"
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      {/* Bottom Right Circle */}
      <motion.div
        className="absolute w-64 h-64 bg-yellow-300 rounded-full blur-3xl opacity-20 bottom-0 right-16"
        animate={{ y: [0, 60, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      ></motion.div>

      {/* ========================
          MAIN HERO CONTENT
      ======================== */}
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.img
          src={profile}
          alt="profile"
          className="w-40 h-40 rounded-full mx-auto mb-6 border-4 border-white shadow-lg object-cover"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        />

        <motion.h1
          className="text-4xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Hi, I'm <span className="text-blue-600">Israt Jaman Jany</span>
        </motion.h1>

        <motion.h2
          className="text-xl md:text-2xl text-gray-700 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Web Developer
        </motion.h2>

        {/* <motion.a
          href="https://drive.google.com/file/d/1ZFCsZA2wN_7CO_GG79hfvxQR6J-DbwXw/view?usp=sharing"
          download="Israt_Jaman_Jany_Resume.pdf"
          className="inline-block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <button className="bg-blue-600 text-white py-3 px-6 rounded-full shadow-lg hover:bg-blue-700 transition">
            Download Resume
          </button>
        </motion.a> */}
        <motion.a
  href="https://drive.google.com/uc?export=download&id=1ZFCsZA2wN_7CO_GG79hfvxQR6J-DbwXw"
  download="Israt_Jaman_Jany_Resume.pdf"
  className="inline-block"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1, delay: 0.4 }}
>
  <button className="bg-blue-600 text-white py-3 px-6 rounded-full shadow-lg hover:bg-blue-700 transition">
    Download Resume
  </button>
</motion.a>


        <motion.div
          className="flex justify-center gap-6 mt-6 text-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <a
            href="https://github.com/IJ-Jany"
            target="_blank"
            className="hover:text-blue-600 transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/israt-jaman-jany/"
            target="_blank"
            className="hover:text-blue-600 transition"
          >
            <FaLinkedin />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
