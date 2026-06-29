"use client";

import { motion, type Variants } from "framer-motion";
import { ExternalLink, GitBranch } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { projects } from "@/data/portfolio";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 34, filter: "blur(7px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
  }
};

export function ProjectsSection() {
  return (
    <AnimatedSection id="projects">
      <SectionHeading
        eyebrow="Projects"
        title="Applied machine learning and analytics work."
        description="Three focused projects across job market intelligence, recommendation systems and predictive workforce analytics."
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid gap-6 lg:grid-cols-3"
      >
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <motion.article
              key={project.title}
              variants={item}
              whileHover={{ y: -12, rotateX: 2.5, rotateY: -2.5 }}
              transition={{ type: "spring", stiffness: 150, damping: 18 }}
              className="glass premium-border card-hover group flex h-full flex-col overflow-hidden rounded-3xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                <Image
                  src={project.image}
                  alt={`${project.title} project visual`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/8 to-transparent" />
                <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-black/40 text-blue-100 shadow-lg shadow-black/20 backdrop-blur-md transition group-hover:border-blue-300/35 group-hover:bg-blue-500/16">
                  <Icon size={21} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-xl font-semibold leading-tight text-white">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-blue-300/18 bg-blue-500/[0.075] px-3 py-1.5 text-xs font-semibold text-blue-100 shadow-sm shadow-blue-500/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/10 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-blue-300/40 hover:bg-blue-500/14 hover:shadow-blue-500/15"
                  >
                    <GitBranch size={16} />
                    GitHub
                  </Link>
                  {project.liveUrl ? (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition duration-300 hover:-translate-y-0.5 hover:bg-blue-400"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </Link>
                  ) : null}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </AnimatedSection>
  );
}
