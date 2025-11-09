"use client"

export default function Stats() {
  const stats = [
    { number: "85+", label: "Projects Completed" },
    { number: "50+", label: "Happy Clients" },
    { number: "10+", label: "Expert Team Members" },
  ]

  return (
    <section id="stats" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-lg bg-[#F9EDE9] hover:shadow-lg hover:bg-[#E85C0D]/5 transition-all hover:-translate-y-1"
            >
              <div className="text-5xl font-bold text-[#E85C0D] mb-2">{stat.number}</div>
              <p className="text-[#1C3454] font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
