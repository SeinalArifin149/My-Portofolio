import { FiMapPin } from "react-icons/fi";
import profileImg from "./profile.png";

export function Profile() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div className="absolute -inset-4 rounded-[2rem] border border-brand/10" />
      <div className="surface-card relative overflow-hidden rounded-[1.65rem] p-3">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] bg-slate-800">
          <img
            src={profileImg}
            alt="Seinal Arifin"
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07111c] via-transparent to-transparent" />
          <div className="absolute inset-x-5 bottom-5">
            <p className="font-display text-xl font-semibold text-white">Seinal Arifin</p>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-300">
              <FiMapPin aria-hidden="true" className="text-brand" />
              Bangkalan, Indonesia
            </p>
          </div>
        </div>
      </div>
      <div className="surface-card absolute -bottom-5 -left-8 hidden items-center gap-3 px-4 py-3 sm:flex">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-50" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
        </span>
        <span className="text-sm font-medium text-slate-200">Terbuka untuk kolaborasi</span>
      </div>
    </div>
  );
}
