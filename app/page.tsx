import type { Metadata } from "next"

import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { Work } from "@/components/sections/Work"
import { Experience } from "@/components/sections/Experience"
import { Skills } from "@/components/sections/Skills"
import { Contact } from "@/components/sections/Contact"
import { ScrollSpy } from "@/components/site/ScrollSpy"
import { pageMetadata } from "@/lib/metadata"

export const metadata: Metadata = pageMetadata({
  title: "Home",
  description:
    "Portfolio of Joren D. Bagadiong, a frontend developer focused on creating fast and accessible websites with React, Next.js, and Tailwind CSS.",
  path: "/",
})

export default function Home() {
  return (
    <>
      <ScrollSpy />
      <Hero />
      <About />
      <Work />
      <Experience />
      <Skills />
      <Contact />
    </>
  )
}
