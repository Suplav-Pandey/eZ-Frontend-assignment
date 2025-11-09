"use client"

import { Film, Palette, ImageIcon } from "lucide-react"

export default function Services() {
  const services = [
    {
      icon: Film,
      title: "Film Production",
      description:
        "Full-service film production from concept to final edit, including cinematography, direction, and post-production.",
    },
    {
      icon: Palette,
      title: "Branding",
      description:
        "Creative branding solutions that tell your story and connect with your audience through visual excellence.",
    },
    {
      icon: ImageIcon,
      title: "Art Curation",
      description:
        "Expert art direction and curation for your visual content, ensuring every frame tells your unique story.",
    },
  ]

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-[#1C3454] text-center mb-16">Our Services</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={index}
                className="p-8 bg-white rounded-lg shadow-sm hover:shadow-lg hover:border-[#E85C0D] transition-all border border-[#E85C0D]/10 group hover:-translate-y-1"
              >
                <div className="mb-4 inline-block p-3 bg-[#E85C0D]/10 group-hover:bg-[#E85C0D]/20 rounded-lg transition-colors">
                  <IconComponent size={28} className="text-[#E85C0D]" />
                </div>
                <h4 className="text-2xl font-bold text-[#1C3454] mb-3">{service.title}</h4>
                <p className="text-[#1C3454]/60">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
