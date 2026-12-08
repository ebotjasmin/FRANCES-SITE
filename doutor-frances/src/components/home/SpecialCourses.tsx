"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { courses, categories } from "../../data/courses";

function CourseImage({
  image,
  title,
  id,
}: {
  image: string;
  title: string;
  id: number;
}) {
  const [error, setError] = useState(false);

  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-navy">

      {!error ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() => setError(true)}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">

          <span className="font-display text-8xl text-white/15">
            {String(id).padStart(2, "0")}
          </span>

          <span className="absolute bottom-5 left-6 font-display italic text-xl text-[#D9B874]">
            Doutor Francês
          </span>

        </div>
      )}

      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />

    </div>
  );
}

export default function SpecialCourses() {
  const [active, setActive] = useState("Todos");
  const reduced = useReducedMotion();

  const filteredCourses = courses.filter(
    (course) =>
      active === "Todos" ||
      course.category === active ||
      (active === "Intensivos" && course.category === "Imigração")
  );

  return (
    <section
      id="formacoes"
      className="max-w-[1600px] mx-auto px-5 lg:px-10 py-16 lg:py-24"
    >
      {!reduced && (
        <video
          className="df-background-video"
          src="/videos/paris.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        />
      )}
      <div className="df-video-overlay" aria-hidden="true" />


      <motion.div
        initial={reduced ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >

        <div className="flex items-center gap-4 mb-6">

          <div className="w-12 h-px bg-gold" />

          <p className="uppercase tracking-[0.2em] text-sm text-gold-dark">
            Nossas formações
          </p>

        </div>

        <div className="grid lg:grid-cols-[60%_40%] items-end gap-y-6">

          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">

            Um francês para
            <br />

            <em className="font-medium italic">
              cada objetivo.
            </em>

          </h2>

          <p className="text-lg text-navy/75 leading-relaxed max-w-lg lg:pb-2">

            Para viajar, estudar, trabalhar ou construir uma
            nova vida em outro país. Encontre a formação
            ideal para você.

          </p>

        </div>

      </motion.div>

      <div
        role="group"
        aria-label="Filtrar cursos"
        className="df-formation-filters flex flex-wrap gap-x-7 gap-y-4 mt-12 mb-10 border-b border-navy/20"
      >

        {categories.map((category) => (

          <button
            key={category}
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={`
              relative pb-4 text-sm lg:text-base
              transition-colors duration-300
              ${
                active === category
                  ? "text-navy font-semibold"
                  : "text-navy/65 hover:text-gold-dark"
              }
            `}
          >

            {category}

            {active === category && (
              <motion.span
                layoutId="activeCourseFilter"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                transition={{
                  duration: reduced ? 0 : 0.35,
                }}
              />
            )}

          </button>

        ))}

      </div>

      <p
        aria-live="polite"
        className="text-sm text-navy/60 mb-7"
      >
        {filteredCourses.length}{" "}
        {filteredCourses.length === 1
          ? "formação encontrada"
          : "formações encontradas"}
      </p>

      <motion.div
        layout={!reduced}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-14"
      >

        <AnimatePresence>

          {filteredCourses.map((course) => (

            <motion.article
              layout={!reduced}
              key={course.id}
              initial={reduced ? false : { opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduced ? 0 : 0.4,
              }}
              className="group flex flex-col df-formation-card"
            >

              <CourseImage
                image={course.image}
                title={course.title}
                id={course.id}
              />

              <div className="flex justify-between items-center gap-3 mt-5 mb-3">

                <p className="uppercase tracking-[0.13em] text-xs text-gold-dark font-semibold">
                  {course.category}
                </p>

                <p className="text-xs text-navy/65">
                  {course.level}
                </p>

              </div>

              <h3 className="font-display text-3xl xl:text-4xl leading-tight tracking-tight">

                {course.title}

              </h3>

              <p className="text-base leading-7 text-navy/75 mt-4 mb-6">

                {course.description}

              </p>

              <Link
                href={`/cursos/${course.slug}`}
                className="mt-auto flex justify-between items-center py-4 border-t border-navy/25 hover:border-gold hover:text-gold-dark transition-all duration-300"
              >

                <span className="font-medium">
                  Saiba mais
                </span>

                <ArrowUpRight
                  size={22}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

              </Link>

            </motion.article>

          ))}

        </AnimatePresence>

      </motion.div>

    </section>
  );
}
