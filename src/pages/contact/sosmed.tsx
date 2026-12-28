import { motion } from "framer-motion"
import { FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export function Sosmed_Icons() {
  return (
    <div className="space-y-4 text-center md:text-left">

      <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-300">
        Follow Me
      </h3>

      <motion.div
        className="flex flex-wrap justify-center gap-3 md:justify-start"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ staggerChildren: 0.15 }}
      >

        <a aria-label="GitHub" href="https://github.com/SeinalArifin149" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-xl text-slate-200 transition hover:border-brand/50 hover:text-brand">
          <FaGithub/>
        </a>

        <a aria-label="LinkedIn" href="https://www.linkedin.com/in/seinal-arifin-9968b8354" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-xl text-slate-200 transition hover:border-brand/50 hover:text-brand">
          <FaLinkedin/>
        </a>

        <a aria-label="Facebook" href="https://www.facebook.com/share/1CJv5sjRf7/" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-xl text-slate-200 transition hover:border-brand/50 hover:text-brand">
          <FaFacebook/>
        </a>

        <a aria-label="Instagram" href="https://www.instagram.com/mr.z_332" target="_blank" rel="noopener noreferrer" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-xl text-slate-200 transition hover:border-brand/50 hover:text-brand">
          <FaInstagram/>
        </a>

        <a href="https://wa.me/6287889817650" target="_blank" rel="noopener noreferrer" className="outline-button min-h-12 px-4 text-sm">
          <FaWhatsapp className="text-lg text-green-400"/>
          WhatsApp
        </a>

      </motion.div>

    </div>
  );
}