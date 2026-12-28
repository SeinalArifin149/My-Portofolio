import { motion } from "framer-motion"; // Import motion
import ActifytySection from "./list";
import { ProfileQuotes, TextQuotes } from "./quotes";
import { GithubActivity } from "../../components";


export function Activity() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="section-wrap"
            id="activity"
        >
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="mb-12 text-center"
            >
                <span className="eyebrow">Beyond the screen</span>
                <h2 className="section-title">Activities &amp; experience</h2>
                <p className="section-description mx-auto">
                    Pengalaman, komunitas, dan hal-hal yang terus membentuk perjalanan saya.
                </p>
            </motion.div>
            <ActifytySection />
            <GithubActivity />


            {/* Quotes */}
            <motion.div
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className=" px-6 py-10"
            >
                <div className="grid grid-cols-12 gap-6">
                    <ProfileQuotes />
                    <TextQuotes />
                </div>
            </motion.div>
        </motion.div>
    );
}