"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink, messages } from "../../lib/whatsapp";
import { courses } from "../../data/courses";

export default function WhatsAppButton() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  const reduced = useReducedMotion();

  let message = messages.general;

  const course = courses.find(
    (item) => pathname === `/cursos/${item.slug}`
  );

  if (course) {
    message =
      `Olá, professor! Vim pelo site Doutor Francês e tenho interesse no curso ${course.title}. Gostaria de conhecer os horários e valores disponíveis.`;
  }

  if (pathname === "/loja") {
    message = messages.store;
  }

  if (pathname === "/teste-de-nivel") {
    message = messages.test;
  }

  if (pathname === "/contato") {
    message = messages.contact;
  }

  const link = whatsappLink(message);

  if (!link) return null;

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : 0.8,
      }}
      className="fixed bottom-5 right-5 lg:bottom-8 lg:right-8 z-[60] group"
    >

      <div className="
        absolute right-[78px] top-1/2
        -translate-y-1/2
        hidden md:block
        whitespace-nowrap
        bg-navy text-white
        px-5 py-3
        text-sm
        opacity-0
        translate-x-3
        pointer-events-none
        transition-all duration-300
        group-hover:opacity-100
        group-hover:translate-x-0
        group-focus-within:opacity-100
      ">
        Fale com um professor
      </div>

      <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar pelo WhatsApp"
        whileHover={reduced ? {} : { scale: 1.08 }}
        whileTap={reduced ? {} : { scale: 0.95 }}
        className="
          flex items-center justify-center
          w-14 h-14 lg:w-16 lg:h-16
          rounded-full
          bg-[#128C47]
          hover:bg-[#0E753A]
          text-white
          shadow-lg
          border-2 border-white
          transition-colors duration-300
        "
      >

        <FaWhatsapp size={34} />

      </motion.a>

    </motion.div>
  );
}
