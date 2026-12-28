import type { ReactNode } from "react"
import { Navbar } from "../navbar/Navbar"

type MainProps = {
  children: ReactNode
}

export function Main({ children }: MainProps) {
  return (
    <div className="portfolio-main w-full">
      <Navbar />
      <div className="relative z-10 pt-20">{children}</div>
    </div>
  )
}