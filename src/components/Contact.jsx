import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-16 px-6 bg-gray-50">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Contact <span className="text-blue-600">Me</span>
      </h2>

      <motion.div
        className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Email */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow hover:scale-105 transition-transform text-center"
          whileHover={{ scale: 1.05 }}
        >
          <FaEnvelope className="text-blue-600 mx-auto mb-2 text-2xl" />
          <h3 className="text-lg font-semibold mb-1">Email</h3>
          <p className="text-gray-600">yourname@email.com</p>
        </motion.div>

        {/* Phone */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow hover:scale-105 transition-transform text-center"
          whileHover={{ scale: 1.05 }}
        >
          <FaPhone className="text-green-500 mx-auto mb-2 text-2xl" />
          <h3 className="text-lg font-semibold mb-1">Phone</h3>
          <p className="text-gray-600">+123 456 7890</p>
        </motion.div>

        {/* WhatsApp */}
        <motion.div
          className="bg-white p-6 rounded-xl shadow hover:scale-105 transition-transform text-center"
          whileHover={{ scale: 1.05 }}
        >
          <FaWhatsapp className="text-green-600 mx-auto mb-2 text-2xl" />
          <h3 className="text-lg font-semibold mb-1">WhatsApp</h3>
          <p className="text-gray-600">+123 456 7890</p>
        </motion.div>
      </motion.div>

      {/* Optional Button */}
      <motion.div
        className="text-center mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <a
          href="mailto:yourname@email.com"
          className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full shadow hover:bg-blue-700 transition-colors"
        >
          Send Email
        </a>
      </motion.div>
    </section>
  );
}

export default Contact;
