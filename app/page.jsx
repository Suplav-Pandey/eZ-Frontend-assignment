"use client"

import { useRef } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Stats from "@/components/stats"
import Services from "@/components/services"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  const contactRef = useRef(null)

  return (
    <div className="bg-[#F9EDE9] min-h-screen">
      <Header contactRef={contactRef} />
      <Hero contactRef={contactRef} />
      <Stats />
      <Services />
      <Contact ref={contactRef} />
      <Footer />
    </div>
  )
}
