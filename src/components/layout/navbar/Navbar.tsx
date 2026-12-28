import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LogoZayn from "./logo";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";

const menuNavbar = [
  { label: "Home", id: "home" },
  { label: "Portofolio", id: "portofolio" },
  { label: "My Project", id: "project" },
  { label: "My Activity", id: "activity" },
  { label: "Contact", id: "contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 border-b border-white/[0.06]
                 bg-[#080e17]/80 px-5 backdrop-blur-xl sm:px-8"
    >
      <div className="mx-auto flex min-h-[76px] max-w-6xl items-center justify-between">
        <button type="button" onClick={() => handleScroll("home")} aria-label="Kembali ke beranda">
          <LogoZayn />
        </button>

      {/* Hamburger */}
      <motion.button
        whileTap={{ scale: 0.9 }}
        transition={{ duration: 0.2 }}
        className="relative z-[100] rounded-lg border border-white/10 p-2 text-xl text-white md:hidden"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Tutup menu" : "Buka menu"}
        aria-expanded={open}
      >
        {open ? <FiX /> : <FiMenu />}
      </motion.button>

      {/* Desktop Menu */}
      <ul className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
        {menuNavbar.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleScroll(item.id)}
              className="py-2 transition-colors duration-200 hover:text-brand"
            >
              {item.label}
            </button>
          </li>
        ))}
        <li>
          <button onClick={() => handleScroll("contact")} className="accent-button min-h-10 px-4 py-2 text-xs">
            Hubungi saya <FiArrowUpRight aria-hidden="true" />
          </button>
        </li>
      </ul>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed left-0 right-0 top-[76px] z-[9999] border-b border-white/10
                       bg-[#0b121d]/95 shadow-2xl shadow-black/30 backdrop-blur-xl md:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08 },
                },
              }}
              className="flex flex-col gap-2 px-6 py-6 text-gray-100 font-medium"
            >
              {menuNavbar.map((item) => (
                <motion.li
                  key={item.id}
                  variants={{
                    hidden: { x: -20, opacity: 0 },
                    show: { x: 0, opacity: 1 },
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleScroll(item.id)}
                    className="block w-full text-left py-3 px-4 
                               hover:bg-white/10 hover:text-blue-500 
                               transition rounded-lg cursor-pointer"
                  >
                    {item.label}
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}