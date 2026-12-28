import { FiArrowUpRight } from "react-icons/fi";

interface ActivityCardProps {
  title: string;
  category: string;
  image: string;
  link?: string;
}

export function ActivityCard({ title, category, image, link }: ActivityCardProps) {
  const isExternalLink = Boolean(link && link !== "#");
  const cardClassName =
    "group surface-card block h-full overflow-hidden p-3 transition duration-300 hover:-translate-y-1 hover:border-brand/30";

  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-slate-800">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#08111c]/80 px-3 py-1 text-[0.68rem] font-semibold tracking-wide text-brand backdrop-blur-md">
          {category}
        </span>
      </div>
      <div className="flex items-start justify-between gap-3 px-2 pb-2 pt-4">
        <h3 className="font-display text-base font-semibold leading-snug text-white sm:text-lg">
          {title}
        </h3>
        {isExternalLink && (
          <FiArrowUpRight
            aria-hidden="true"
            className="mt-1 shrink-0 text-lg text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
          />
        )}
      </div>
    </>
  );

  if (isExternalLink) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClassName}
      >
        {content}
      </a>
    );
  }

  return <article className={cardClassName}>{content}</article>;
}
