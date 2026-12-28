import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";

export function Text() {
  return (
    <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
      <span className="eyebrow">Software developer &amp; Informatics student</span>
      <div>
        <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-[-0.06em] text-white sm:text-6xl xl:text-7xl">
          Seinal
          <br />
          <span className="text-brand">Arifin.</span>
        </h1>
      </div>

      <p className="max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
        Mahasiswa Teknik Informatika Universitas Trunojoyo Madura dari Bangkalan
        yang tertarik membangun produk digital melalui pengembangan web,
        kecerdasan buatan, dan analisis data.
      </p>

      <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
        <a href="#project" className="accent-button">
          Lihat proyek <FiArrowUpRight aria-hidden="true" />
        </a>
        <a href="#contact" className="outline-button">
          Mari terhubung <FiArrowDownRight aria-hidden="true" />
        </a>
      </div>

      <a
        href="https://chatgpt.com/share/6a5b1ba7-af78-83ec-89e3-19750dc3322f"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-slate-400 transition-colors hover:text-brand"
      >
        Masih ragu? Tanyakan langsung ke AI <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
