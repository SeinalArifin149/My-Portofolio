import { motion } from "framer-motion"
import { Profile_Contact } from "./profile"
import { Text_Contact } from "./text"
import { Sosmed_Icons } from "./sosmed";

export function Contact() {
  return (
    <section
      id="contact"
      className="section-wrap flex flex-col justify-center"
    >
      <div className="surface-card grid w-full items-center gap-8 overflow-hidden p-6 sm:p-10 md:grid-cols-2 md:gap-10 lg:p-14">

        {/* TEXT + SOSMED */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="order-2 space-y-8 md:order-1"
        >
          <Text_Contact />
          <Sosmed_Icons />
        </motion.div>

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="order-1 md:order-2"
        >
          <Profile_Contact />
        </motion.div>

      </div>
      <footer className="pt-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Seinal Arifin. Dibuat dengan semangat untuk terus belajar.
      </footer>
    </section>
  );
}