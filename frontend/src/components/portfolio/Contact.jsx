import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Copy, Check, Github, Linkedin, Twitter, Shield } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { personalInfo } from "../../data/mock";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (MOCK)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", message: "" });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Fake PGP fingerprint for aesthetic
  const pgpFingerprint = "4A8B 9C2D 1E3F 5678 90AB CDEF 1234 5678 9ABC DEF0";

  return (
    <section id="contact" className="relative py-24 bg-[#0a0a0a]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-red-500 font-mono text-sm">07. What's Next?</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            Have a project in mind or want to discuss opportunities? I&apos;d love to hear
            from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-mono text-gray-400 mb-2"
                >
                  Name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="bg-[#0d0d0d] border-[#222] text-white placeholder-gray-600 focus:border-red-500 focus:ring-red-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-mono text-gray-400 mb-2"
                >
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="bg-[#0d0d0d] border-[#222] text-white placeholder-gray-600 focus:border-red-500 focus:ring-red-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-mono text-gray-400 mb-2"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Your message..."
                  className="bg-[#0d0d0d] border-[#222] text-white placeholder-gray-600 focus:border-red-500 focus:ring-red-500/20 resize-none"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 h-auto font-medium disabled:opacity-50 hover:shadow-lg hover:shadow-red-600/25 transition-all"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Sending...
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Message Sent!
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Message
                  </span>
                )}
              </Button>
            </form>

            {/* Success message */}
            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-green-900/20 border border-green-900/30 rounded-lg"
              >
                <p className="text-green-400 text-sm font-mono">
                  [SUCCESS] Message received. I&apos;ll get back to you soon!
                </p>
              </motion.div>
            )}
          </motion.div>

          {/* Contact Info & PGP */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Email card */}
            <div className="p-6 bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-red-900/20 rounded-lg flex items-center justify-center text-red-500">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">
                    Email
                  </p>
                  <p className="text-white font-medium">{personalInfo.email}</p>
                </div>
              </div>
              <Button
                onClick={copyEmail}
                variant="outline"
                className="w-full border-[#333] text-white hover:bg-white/5 hover:border-red-500/50 transition-all"
              >
                {copied ? (
                  <span className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-500" />
                    Copied!
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Copy className="w-4 h-4" />
                    Copy Email
                  </span>
                )}
              </Button>
            </div>

            {/* Social Links */}
            <div className="p-6 bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl">
              <p className="text-xs text-gray-500 font-mono uppercase tracking-wider mb-4">
                Connect
              </p>
              <div className="flex gap-3">
                <a
                  href={personalInfo.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-[#111] border border-[#222] rounded-lg text-gray-400 hover:text-white hover:border-red-500/50 transition-colors"
                >
                  <Github className="w-5 h-5" />
                  <span className="text-sm">GitHub</span>
                </a>
                <a
                  href={personalInfo.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-[#111] border border-[#222] rounded-lg text-gray-400 hover:text-white hover:border-red-500/50 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="text-sm">LinkedIn</span>
                </a>
                <a
                  href={personalInfo.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 p-3 bg-[#111] border border-[#222] rounded-lg text-gray-400 hover:text-white hover:border-red-500/50 transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                  <span className="text-sm">Twitter</span>
                </a>
              </div>
            </div>

            {/* PGP Block (aesthetic) */}
            <div className="p-6 bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-4 h-4 text-red-500" />
                <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">
                  PGP Fingerprint
                </p>
              </div>
              <div className="font-mono text-xs text-gray-600 break-all leading-relaxed p-3 bg-[#0a0a0a] border border-[#1a1a1a] rounded">
                {pgpFingerprint}
              </div>
              <p className="mt-3 text-xs text-gray-600">
                For encrypted communications
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
