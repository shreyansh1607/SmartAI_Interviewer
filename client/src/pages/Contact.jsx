import React, { useState } from "react";
import { motion } from "motion/react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";
import emailjs from "@emailjs/browser";
import Navbar from "../components/Navbar";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    toast.loading("Sending message...");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID || "dummy_id",
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "dummy_id",
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "dummy_key"
      )
      .then(() => {
        toast.dismiss();
        toast.success(" Message sent successfully!");
        setForm({ name: "", email: "", message: "" });
      })
      .catch(() => {
        toast.dismiss();
        toast.error(" Failed to send message. Try again.");
      });
  };
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#f6f6f6] via-white to-[#eaeaea] overflow-hidden flex flex-col">
      <div className="relative z-50">
        <Navbar />
      </div>
      
      {/* Background placeholder for the grid mentioned in template */}
      <div className="absolute inset-0 opacity-10 z-0 bg-repeat bg-center" style={{ backgroundImage: "radial-gradient(circle, #059669 1px, transparent 1px)", backgroundSize: "40px 40px" }} />

      <div className="relative z-10 px-6 py-20 md:px-20 max-w-4xl mx-auto flex-1 w-full">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center text-neutral-900 mb-12"
        >
          Get In Touch
        </motion.h1>

        {/* Contact Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="bg-white/30 backdrop-blur-md border border-white/20 rounded-xl p-8 shadow-lg space-y-6"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4 }}
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 bg-white/70 transition-all"
              />
            </motion.div>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 bg-white/70 transition-all"
              />
            </motion.div>
          </div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <textarea
              name="message"
              rows={5}
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 bg-white/70 transition-all"
            ></textarea>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition shadow-sm font-medium"
            >
              Send Message
            </button>
          </motion.div>
        </motion.form>
        <Toaster position="top-right" />
      </div>
    </main>
  );
};

export default Contact;
