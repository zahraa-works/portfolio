"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import AboutPage from "../certificationsANDExp/page";

const MotionLink = motion.create(Link);

const cards = [
  {
  id: 1,
  title: "Certifications and Experience",
  description:
    "Informatics Engineering graduate specialized in AI, with hands-on experience building full-stack web applications and scalable database systems.",
  href: "/certificationsANDExp",
  bgImage: "/image/next.jpg",
  accent: "from-cyan-500/20 to-blue-600/20 border-cyan-400/30",
},
  {
    id: 2,
    tag: "02 — PROJECTS",
    title: "Selected Works",
    description:
      "A curated collection of full-stack platforms, dashboards, and web solutions crafted with clean architecture.",
    href: "/myProject",
    bgImage: "/image/project.jpg",
    accent: "from-cyan-500/20 to-blue-600/20 border-cyan-400/30",
  },
  {
    id: 3,
    tag: "03 — CONTACT",
    title: "Let's Work Together",
    description:
      "Open to freelance opportunities, collaborations, and engineering roles. Reach out to discuss your next idea.",
    href: "/contact",
    bgImage: "/image/skills1.jpg",
    accent: "from-cyan-500/20 to-blue-600/20 border-cyan-400/30",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.25,
      delayChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 110,
      damping: 16,
    },
  },
};

export default function Home() {
  return (
    <main
      dir="ltr"
      className="relative min-h-screen bg-neutral-950 text-gray-200 flex items-center justify-center p-6 md:p-12 overflow-hidden"
    >
      {/* طبقة الخلفية الشفافة فوق سواد صريح بدون أي أبيض */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
        style={{
          backgroundImage: "url('/image/bg.jpg')",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full"
      >
        {cards.map((card) => (
          <MotionLink
            key={card.id}
            href={card.href}
            variants={cardVariants}
            whileHover={{
              scale: 1.05,
              y: -8,
              zIndex: 20,
              transition: { type: "spring", stiffness: 300, damping: 20 },
            }}
            whileTap={{ scale: 0.99 }}
            className={`group relative overflow-hidden rounded-2xl border bg-gradient-to-br ${card.accent} bg-neutral-900/80 backdrop-blur-md p-8 shadow-2xl cursor-pointer transition-shadow duration-300 hover:shadow-cyan-500/15`}
          >
            {card.bgImage && (
              <>
                <div
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60 transition-transform duration-500 group-hover:scale-105"
                  style={{ backgroundImage: `url('${card.bgImage}')` }}
                />
                <div className="absolute inset-0 bg-neutral-950/50" />
              </>
            )}

            <div
              style={{ opacity: 0.8, zIndex: 1300 }}
              className="relative"
            >
              <h2 className="text-2xl font-bold mb-3 text-white">
                {card.title}
              </h2>

              <p className="leading-relaxed text-sm md:text-base text-gray-300">
                {card.description}
              </p>
            </div>
          </MotionLink>
        ))}
      </motion.div>
    </main>
  );
}