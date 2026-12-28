import { motion } from "framer-motion"; // Import motion
import { ActivityCard } from "../../components";
import designerImg from "./img/Designer.jpg";
import ScoutImg from "./img/Scout.jpeg";
import organisasiImg from "./img/organisasi.jpeg";
import HardwareImg from "./img/Hardware.jpeg";
import DataAnalysis from "./img/analysis.jpeg";
import Competition from "./img/competition.jpeg";

const portfolios = [
  {
    title: "Pembina dan Pramuka Aktif",
    category: "Scout (Pramuka)",
    image: ScoutImg,
    link: "#",
  },
  {
    title: "Designer UI/UX",
    category: "Designer",
    image: designerImg,
    link: "#",
  },
  {
    title: "Competition",
    category: "Competition",
    image: Competition,
    link: "#",
  },
  {
    title: "Organda,Pramuka,Organisasi Islam",
    category: "Organisasi",
    image: organisasiImg,
    link: "#",
  },
  {
    title: "Service HP & Upgrade Laptop",
    category: "Hardware Service",
    image: HardwareImg,
    link: "#",
  },
  {
    title: "Data Analysis",
    category: "Data",
    image: DataAnalysis,
    link: "#",
  },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12 },
    },
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export default function ActifytySection() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
        >
            {portfolios.map((item) => (
                <motion.div key={item.title} variants={itemVariants} className="min-w-0">
                    <ActivityCard {...item} />
                </motion.div>
            ))}
        </motion.div>
    );
}