import React from "react";
import { motion } from "framer-motion";
import { MapPin, Briefcase, CheckCircle, Smartphone } from "lucide-react";
import { bio, quickFacts } from "../../data/mock";

const iconMap = {
  MapPin: MapPin,
  Briefcase: Briefcase,
  CheckCircle: CheckCircle,
  Smartphone: Smartphone,
};

const About = () => {
  return (
    <section id="about" className="relative py-24 bg-[#0a0a0a]">
      {/* Section background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-900/[0.02] to-transparent" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-red-500 font-mono text-sm">01.</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">About Me</h2>
            <div className="hidden sm:block h-px flex-1 bg-[#222] max-w-xs" />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Bio - Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="prose prose-invert prose-lg max-w-none">
              {bio.split("\n\n").map((paragraph, index) => (
                <p
                  key={index}
                  className="text-gray-400 leading-relaxed mb-4 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Terminal-style decoration */}
            <div className="mt-8 p-4 bg-[#0d0d0d] border border-[#1a1a1a] rounded-lg font-mono text-sm">
              <span className="text-gray-500">$ </span>
              <span className="text-red-500">whoami</span>
              <p className="text-gray-400 mt-2">
                fullstack_mobile_dev | building apps that matter
              </p>
            </div>
          </motion.div>

          {/* Quick Facts - Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="space-y-4">
              {quickFacts.map((fact, index) => {
                const IconComponent = iconMap[fact.icon];
                return (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.1 * index }}
                    className="group p-4 bg-[#0d0d0d] border border-[#1a1a1a] rounded-lg hover:border-red-900/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 flex items-center justify-center bg-red-900/20 rounded-lg text-red-500 group-hover:bg-red-900/30 transition-colors">
                        {IconComponent && <IconComponent className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">
                          {fact.label}
                        </p>
                        <p className="text-white font-medium">{fact.value}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Status indicator */}
            <div className="mt-6 p-4 bg-green-900/10 border border-green-900/30 rounded-lg">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <span className="text-sm text-green-400 font-mono">
                  Available for new projects
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
