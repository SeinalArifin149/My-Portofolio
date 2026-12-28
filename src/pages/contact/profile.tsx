import { motion } from "framer-motion"
import profileImg from "./anim.png";

export function Profile_Contact() {
  return (
    <div className="relative flex justify-center md:justify-end">
      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-3xl" />

      <motion.img
        src={profileImg}
        alt="Seinal Arifin"
        className="relative w-48 drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)] sm:w-60 md:w-72 lg:w-80"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

    </div>
  );
}