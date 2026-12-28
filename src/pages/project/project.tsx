import { motion } from "framer-motion"; // Import motion
import ProjectSection from "./list";
// import { ProfileQuotes, TextQuotes } from "./quotes";
// import { GithubActivity } from "../../components";

export function Project() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="section-wrap"
            id="project"
        >
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="mb-12 text-center"
            >
                <span className="eyebrow">Selected work</span>
                <h2 className="section-title">Projects I&apos;ve built</h2>
                <p className="section-description mx-auto">
                    Pilihan karya dari pengembangan web, data, hingga eksperimen AI.
                </p>
            </motion.div>

            <ProjectSection />
        </motion.div>
    );
}