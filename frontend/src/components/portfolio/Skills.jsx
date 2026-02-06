import React from "react";
import { motion } from "framer-motion";
import { skills } from "../../data/mock";

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 bg-[#080808]">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(220,38,38,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,0.1) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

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
            <span className="text-red-500 font-mono text-sm">02.</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Skills & Tools</h2>
            <div className="hidden sm:block h-px flex-1 bg-[#222] max-w-xs" />
          </div>
          <p className="text-gray-400 max-w-2xl">
            Technologies and frameworks I use to build exceptional mobile and web experiences.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, skillList], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                <h3 className="text-sm font-mono text-gray-400 uppercase tracking-wider">
                  {category}
                </h3>
              </div>

              {/* Skills List */}
              <div className="flex flex-wrap gap-2">
                {skillList.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.3,
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                    }}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1.5 text-sm bg-[#111] border border-[#222] rounded-lg text-gray-300 hover:border-red-500/50 hover:text-white hover:bg-red-900/10 transition-all cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom decoration - Terminal style */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 p-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg font-mono text-sm"
        >
          <div className="flex items-center gap-2 text-gray-500">
            <span className="text-red-500">$</span>
            <span>npx skills --list --format=json</span>
          </div>
          <div className="mt-2 text-green-500">
            [INFO] {Object.values(skills).flat().length} skills loaded successfully
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
