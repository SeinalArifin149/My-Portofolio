import { GitHubCalendar } from "react-github-calendar";
import { motion } from "framer-motion";

export function GithubActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      viewport={{ once: true }}
      className="surface-card my-10 overflow-hidden p-5 sm:p-8"
    >
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mb-6 text-center font-display text-xl font-semibold text-white sm:text-2xl"
      >
        My GitHub Activity
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="overflow-x-auto text-white"
      >
        <GitHubCalendar
          username="seinalarifin149"
          blockSize={17}
          blockMargin={5}
          fontSize={15}
          colorScheme="dark"
          year={2026}
        />
      </motion.div>
    </motion.div>
  );
}
