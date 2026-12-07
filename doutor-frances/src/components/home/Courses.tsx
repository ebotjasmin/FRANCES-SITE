"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { whatsappLink, messages } from "../../lib/whatsapp";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";

const courses = [
  {
    title: "Individual",
    image: "/images/cursos/individual.jpg",
    video: "/videos/individual.mp4",
    description: "Aulas personalizadas para o seu objetivo.",
  },
  {
    title: "Em grupo",
    image: "/images/cursos/grupo.jpg",
    video: "/videos/grupo.mp4",
    description: "Aprenda e evolua junto com outros alunos.",
  },
  {
    title: "Conversação",
    image: "/images/cursos/conversacao.jpg",
    video: "/videos/conversacao.mp4",
    description: "Desenvolva confiança para falar francês.",
  },
];

function CourseCard({
  course,
  index,
  onPlay,
}: {
  course: (typeof courses)[number];
  index: number;
  onPlay: () => void;
}) {
  const [imageError, setImageError] = useState(false);

  const oferta =
    course.title === "Conversação"
      ? "/cursos/conversacao"
      : whatsappLink(course.title === "Individual" ? messages.individual : messages.group)
        ?? "/contato";
  const abreWhatsApp = oferta.startsWith("https://wa.me/");

  const reduced = useReducedMotion();

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.15 }}
      className="group"
    >
      <button
        type="button"
        onClick={onPlay}
        aria-label={`Assistir ao vídeo ${course.title}`}
        className="relative block w-full aspect-[2/1] overflow-hidden bg-navy"
      >
        {!imageError ? (
          <Image
            src={course.image}
            alt={course.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            onError={() => setImageError(true)}
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-7xl text-white/15">
              DrF
            </span>
          </div>
        )}

        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-all duration-500" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-center justify-center w-14 h-14 lg:w-16 lg:h-16 rounded-full bg-white text-navy shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-white">
            <Play
              size={24}
              fill="currentColor"
              className="ml-1"
            />
          </div>
        </div>
      </button>

      <h3 className="font-display text-3xl lg:text-4xl font-semibold mt-3">
        {course.title}
      </h3>

      <p className="text-navy/75 text-base mt-2">
        {course.description}
      </p>

      <Link
        href={oferta}
        target={abreWhatsApp ? "_blank" : undefined}
        rel={abreWhatsApp ? "noopener noreferrer" : undefined}
        aria-label={`Saiba mais: ${course.title}`}
        className="mt-4 inline-flex min-h-11 items-center gap-2 border-b border-navy font-semibold hover:text-gold-dark"
      >
        Saiba mais <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </motion.article>
  );
}

export default function Courses() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    if (!activeVideo) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveVideo(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [activeVideo]);

  return (
    <section
      id="cursos"
      className="max-w-[1600px] mx-auto px-5 lg:px-10"
    >
      <div className="py-7 lg:py-9 border-b border-navy">

        <div className="flex flex-wrap justify-between items-center gap-4 mb-6">

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl tracking-tight">
            Escolha seu curso
          </h2>

          <Link
            href="/#formacoes"
            className="flex items-center gap-2 font-display text-xl lg:text-2xl font-semibold border-b border-navy hover:text-gold-dark hover:border-gold-dark"
          >
            Ver todos os cursos
            <ArrowUpRight size={22} />
          </Link>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {courses.map((course, index) => (
            <CourseCard
              key={course.title}
              course={course}
              index={index}
              onPlay={() => {
                setVideoError(false);
                setActiveVideo(course.video);
              }}
            />
          ))}

        </div>
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reprodução de vídeo"
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-5"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              autoFocus
              aria-label="Fechar vídeo"
              onClick={() => setActiveVideo(null)}
              className="absolute -top-12 right-0 text-white hover:text-gold"
            >
              <X size={34} />
            </button>

            {videoError ? (
              <div className="aspect-video bg-navy flex items-center justify-center text-white font-display text-3xl">
                Vídeo em breve
              </div>
            ) : (
              <video
                key={activeVideo}
                src={activeVideo}
                controls
                autoPlay
                playsInline
                onError={() => setVideoError(true)}
                className="w-full max-h-[80vh] bg-black"
              />
            )}
          </div>
        </div>
      )}

    </section>
  );
}
