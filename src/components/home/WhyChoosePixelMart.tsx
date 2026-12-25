
"use client";

import { motion } from "motion/react";

const features = [
  {
    icon: "✦",
    title: "Quality Products",
    description:
      "Discover carefully reviewed digital products designed to help you work smarter and create better.",
  },
  {
    icon: "🔒",
    title: "Secure Payments",
    description:
      "Enjoy a reliable checkout experience with secure payment processing and verified transactions.",
  },
  {
    icon: "⚡",
    title: "Instant Downloads",
    description:
      "Get access to your purchased digital products quickly and download them whenever you need.",
  },
  {
    icon: "🚀",
    title: "Creator Friendly",
    description:
      "Share your creativity, reach new customers, and earn by selling your digital products.",
  },
];

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 100,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function WhyChoosePixelMart() {
  return (
    <section className="w-full bg-background py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Heading */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: false,
            amount: 0.2,
          }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-accent">
            Why PixelMart?
          </span>

          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Everything You Need in One Marketplace
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Whether you are looking for creative resources or ready to
            sell your own work, PixelMart makes the journey easier.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{
                once: false,
                amount: 0.2,
              }}
              transition={{
                duration: 1.1,
                delay: index * 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -10,
                scale: 1.02,
                transition: { duration: 0.25 },
              }}
              className="group rounded-2xl border border-border bg-card p-7 hover:border-accent hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl transition duration-300 group-hover:bg-primary group-hover:text-white">
                {feature.icon}
              </div>

              <h3 className="mb-3 text-lg font-bold text-foreground">
                {feature.title}
              </h3>

              <p className="text-sm leading-7 text-slate-600">
                {feature.description}
              </p>

              <div className="mt-6 h-1 w-10 rounded-full bg-accent transition-all duration-300 group-hover:w-20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
