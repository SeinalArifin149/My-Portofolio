import { Devicon_Left } from "./devicon_left"
import { Devicon_Right } from "./devicon_right"
import { HardSkill } from "./hardskill"
import { SkillBar } from "./skillbar"

export function Portofolio() {
  return (
    <section className="section-wrap" id="portofolio">
      <div className="mb-12 text-center">
        <span className="eyebrow">What I do</span>
        <h2 className="section-title">Skills &amp; expertise</h2>
        <p className="section-description mx-auto">
          Menggabungkan kreativitas dan pendekatan teknis untuk membangun solusi digital yang berguna.
        </p>
      </div>
      <div className="grid grid-cols-12 items-center gap-6 lg:gap-4">

        <Devicon_Left />

        <HardSkill />
        <SkillBar/>

        <Devicon_Right/>
      </div>
    </section>
  )
}
