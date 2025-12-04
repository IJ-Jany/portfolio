import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

function SendMessage() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_g80zyok", // EmailJS service ID
        "service_17t9hej", // EmailJS template ID
        form.current,
        "9UHzMwFHtNRll_lJt" // EmailJS public key
      )
      .then(
        () => {
          setStatus("Message sent successfully!");
          form.current.reset();
        },
        () => {
          setStatus("Failed to send message. Try again later.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative py-16 px-6 bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen flex flex-col items-center overflow-hidden"
    >
      {/* Floating Decorative Circles */}
      <motion.div
        className="absolute w-48 h-48 bg-blue-300 rounded-full blur-3xl opacity-30 top-10 left-6"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-30 bottom-10 right-6"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Section Title */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-800 relative z-10"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Contact Me
      </motion.h2>

      {/* Contact Form */}
      <motion.form
        ref={form}
        onSubmit={sendEmail}
        className="relative z-10 w-full max-w-lg flex flex-col gap-6 p-10 rounded-3xl shadow-2xl bg-white/70 backdrop-blur-md border border-gray-200"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.input
          type="text"
          name="user_name"
          placeholder="Your Name"
          required
          className="border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          whileFocus={{ scale: 1.02 }}
        />
        <motion.input
          type="email"
          name="user_email"
          placeholder="Your Email"
          required
          className="border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          whileFocus={{ scale: 1.02 }}
        />
        <motion.textarea
          name="message"
          rows="5"
          placeholder="Your Message"
          required
          className="border border-gray-300 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition"
          whileFocus={{ scale: 1.02 }}
        />
        <motion.button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-blue-700 transition"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Send Message
        </motion.button>

        {/* Status Message */}
        {status && (
          <motion.p
            className="mt-4 text-center font-medium text-gray-700"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {status}
          </motion.p>
        )}
      </motion.form>
    </section>
  );
}

export default SendMessage;
