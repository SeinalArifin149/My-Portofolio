const skills = [
  {
    name: "Web Development",
    technologies: [
      ["devicon-react-original colored", "React"],
      ["devicon-laravel-original colored", "Laravel"],
      ["devicon-tailwindcss-original colored", "Tailwind CSS"],
    ],
  },
  {
    name: "Data Science",
    technologies: [
      ["devicon-python-plain colored", "Python"],
      ["devicon-mysql-plain colored", "MySQL"],
      ["devicon-mongodb-plain colored", "MongoDB"],
      ["devicon-kaggle-plain colored", "Kaggle"],
    ],
  },
  {
    name: "AI & ML",
    technologies: [
      ["devicon-python-plain colored", "Python"],
      ["devicon-tensorflow-original colored", "TensorFlow"],
      ["devicon-streamlit-plain colored", "Streamlit"],
    ],
  },
  {
    name: "Contribution",
    technologies: [["devicon-github-original text-white", "GitHub"]],
  },
  {
    name: "Currently learning",
    technologies: [
      ["devicon-flutter-plain colored", "Flutter"],
      ["devicon-kotlin-plain colored", "Kotlin"],
    ],
  },
];

export function SkillBar() {
  return (
    <div className="surface-card col-span-12 overflow-hidden p-4 sm:p-5 md:col-span-12 lg:col-span-3 lg:col-start-8">
      <h3 className="mb-4 font-display text-lg font-semibold text-white">Tech stack</h3>
      <div className="divide-y divide-white/[0.07]">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="text-xs font-medium text-slate-400 sm:text-sm">{skill.name}</span>
            <div className="flex items-center gap-2.5">
              {skill.technologies.map(([icon, name]) => (
                <i key={name} className={`${icon} text-lg`} title={name} aria-label={name} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
