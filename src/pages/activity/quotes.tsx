import imgQutes from "./profile.png"
export function ProfileQuotes() {
    return (
      <div className="surface-card col-span-12 flex items-center justify-center overflow-hidden p-6 md:col-span-3">
        <img 
        src={imgQutes}
        alt="Seinal Arifin"
        className="max-h-48 w-auto object-contain" />

      </div>  
    )
}
export function TextQuotes() {
    return (
            <div className="surface-card col-span-12 flex items-center justify-center p-8 md:col-span-9">
                <p className="max-w-xl text-center text-lg leading-relaxed text-slate-200 md:text-2xl">
            “Kode bukan hanya tentang logika,
            tapi tentang kesabaran, konsistensi,
            dan keberanian untuk terus belajar
            meski sering buntu.”
                 </p>
        </div>
    )
}