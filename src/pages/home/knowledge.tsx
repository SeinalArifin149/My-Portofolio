const stats = [
  { value: "2+", label: "Tahun pengalaman" },
  { value: "20+", label: "Proyek selesai" },
  { value: "21+", label: "Tahun usia" },
];

export function Knowledge() {
  return (
    <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="surface-card flex flex-col items-center justify-center px-3 py-5 text-center lg:items-start lg:px-5 lg:py-4 lg:text-left"
        >
          <span className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {stat.value}
          </span>
          <span className="mt-1 text-[0.68rem] leading-tight text-slate-400 sm:text-xs">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
