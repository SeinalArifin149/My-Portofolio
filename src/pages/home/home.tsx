import { motion } from "framer-motion";
import { Profile } from "./profile";
import { Text } from "./text";
import { Knowledge } from "./knowledge";

export function Home() {
  return (
    <motion.main
      id="home"
      className="section-wrap flex min-h-[calc(100svh-5rem)] items-center py-16"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.85fr_0.65fr] lg:gap-10">

        {/* Text */}
        <motion.div
          className="order-2 lg:order-1"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Text />
        </motion.div>

        {/* Profile */}
        <motion.div
          className="order-1 lg:order-2"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Profile />
        </motion.div>

        {/* Knowledge */}
        <motion.div
          className="order-3"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Knowledge />
        </motion.div>

      </div>
    </motion.main>
  );
}
