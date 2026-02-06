import React from "react";
import { motion } from "framer-motion";
import { experience } from "../../data/mock";

const Timeline = () => {
  return (
    <section id="experience" className="relative py-24 bg-[#080808]">
      {/* Background grid */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.01]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(220,38,38,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(220,38,38,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-red-500 font-mono text-sm">04.</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Experience</h2>
            <div className="hidden sm:block h-px flex-1 bg-[#222] max-w-xs" />
          </div>
          <p className="text-gray-400 max-w-2xl">
            My professional journey building mobile and web applications.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[#222] md:-translate-x-1/2" />

          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative mb-12 last:mb-0 pl-8 md:pl-0 ${
                index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%]"
              }`}
            >
              {/* Timeline dot */}
              <div
                className={`absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-red-500 rounded-full border-4 border-[#080808] md:-translate-x-1/2 z-10 ${
                  index === 0 ? "ring-4 ring-red-500/20" : ""
                }`}
              />

              {/* Content card */}
              <div
                className={`bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl p-6 hover:border-red-900/30 transition-colors ${
                  index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                }`}
              >
                {/* Period badge */}
                <span className="inline-block px-3 py-1 text-xs font-mono text-red-400 bg-red-900/20 rounded-full mb-3">
                  {item.period}
                </span>

                {/* Role & Company */}
                <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                <p className="text-gray-500 font-medium mb-4">{item.company}</p>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Achievements */}
                <div className="space-y-2">
                  {item.achievements.map((achievement, achIndex) => (
                    <div
                      key={achIndex}
                      className={`flex items-start gap-2 text-sm text-gray-400 ${
                        index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
                      }`}
                    >
                      <span className="text-red-500 mt-1 shrink-0">▸</span>
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
