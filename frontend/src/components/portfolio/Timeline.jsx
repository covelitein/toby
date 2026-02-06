import React from "react";
import { motion } from "framer-motion";
import { experience } from "../../data/mock";

const Timeline = () => {
  // Animation variants
  const lineVariants = {
    hidden: { height: 0 },
    visible: {
      height: "100%",
      transition: { duration: 1.5, ease: "easeInOut" },
    },
  };

  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: (i) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.3,
        type: "spring",
        stiffness: 300,
        damping: 15,
      },
    }),
  };

  const cardVariants = {
    hidden: (isEven) => ({
      opacity: 0,
      x: isEven ? -50 : 50,
    }),
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.2 + 0.3,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
  };

  return (
    <section id="experience" className="relative py-24 bg-[#080808]">
      {/* Background grid */}
      <div className="absolute inset-0">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.01 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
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
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-red-500 font-mono text-sm"
            >
              04.
            </motion.span>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold text-white"
            >
              Experience
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden sm:block h-px bg-[#222] max-w-xs"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl"
          >
            My professional journey building mobile and web applications.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Animated vertical line */}
          <motion.div
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="absolute left-0 md:left-1/2 top-0 w-px bg-gradient-to-b from-red-500 via-[#222] to-transparent md:-translate-x-1/2"
          />

          {experience.map((item, index) => (
            <div
              key={item.id}
              className={`relative mb-12 last:mb-0 pl-8 md:pl-0 ${
                index % 2 === 0 ? "md:pr-[50%] md:text-right" : "md:pl-[50%]"
              }`}
            >
              {/* Animated timeline dot */}
              <motion.div
                custom={index}
                variants={dotVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`absolute left-0 md:left-1/2 top-0 md:-translate-x-1/2 z-10`}
              >
                <motion.div
                  animate={index === 0 ? {
                    boxShadow: [
                      "0 0 0 0 rgba(220, 38, 38, 0.4)",
                      "0 0 0 10px rgba(220, 38, 38, 0)",
                    ],
                  } : {}}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className={`w-3 h-3 bg-red-500 rounded-full border-4 border-[#080808] ${
                    index === 0 ? "ring-4 ring-red-500/20" : ""
                  }`}
                />
              </motion.div>

              {/* Content card */}
              <motion.div
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                className={`bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl p-6 hover:border-red-900/30 transition-all ${
                  index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                }`}
              >
                {/* Period badge with pulse */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.5, type: "spring" }}
                  className="inline-block px-3 py-1 text-xs font-mono text-red-400 bg-red-900/20 rounded-full mb-3"
                >
                  {item.period}
                </motion.span>

                {/* Role & Company */}
                <h3 className="text-xl font-bold text-white mb-1">{item.role}</h3>
                <p className="text-gray-500 font-medium mb-4">{item.company}</p>

                {/* Description */}
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Achievements with staggered animation */}
                <div className="space-y-2">
                  {item.achievements.map((achievement, achIndex) => (
                    <motion.div
                      key={achIndex}
                      initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.2 + achIndex * 0.1 + 0.6 }}
                      className={`flex items-start gap-2 text-sm text-gray-400 ${
                        index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
                      }`}
                    >
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: achIndex * 0.2 }}
                        className="text-red-500 mt-1 shrink-0"
                      >
                        ▸
                      </motion.span>
                      <span>{achievement}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
