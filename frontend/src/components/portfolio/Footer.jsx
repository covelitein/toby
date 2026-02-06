import React from "react";
import { motion } from "framer-motion";
import { Terminal, Github, Linkedin, Twitter, Heart, ArrowUp } from "lucide-react";
import { personalInfo } from "../../data/mock";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 bg-[#080808] border-t border-[#1a1a1a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo & Copyright */}
          <div className="text-center md:text-left">
            <a href="#hero" className="inline-flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                <Terminal className="w-4 h-4 text-white" />
              </div>
              <span className="font-mono text-white font-semibold tracking-tight">
                alex<span className="text-red-500">.dev</span>
              </span>
            </a>
            <p className="text-gray-500 text-sm">
              © {currentYear} {personalInfo.name}. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-4">
            <a
              href={personalInfo.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-white hover:bg-red-600/20 rounded-lg transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-white hover:bg-red-600/20 rounded-lg transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-gray-500 hover:text-white hover:bg-red-600/20 rounded-lg transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>

          {/* Back to top */}
          <div className="text-center md:text-right">
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm text-gray-400 hover:text-white bg-[#111] border border-[#222] rounded-lg hover:border-red-500/50 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
              Back to top
            </motion.button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-8 border-t border-[#1a1a1a]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600 font-mono">
              // Built with React, TailwindCSS & Framer Motion
            </p>
            <p className="text-xs text-gray-600 flex items-center gap-1">
              Made with <Heart className="w-3 h-3 text-red-500" /> and lots of coffee
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
