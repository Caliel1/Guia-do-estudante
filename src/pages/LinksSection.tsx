import { usefulLinks } from '../data/links'

export default function LinksSection() {
  return (
    <section id="links" className="py-14 px-4 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-extrabold text-stone-800 mb-1">
          Links Úteis
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          Acesso rápido aos principais portais da UNAMA.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {usefulLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="group flex items-center gap-4 bg-white border border-stone-200 rounded-xl p-4 hover:border-[#2d5016] hover:shadow-sm transition-all"
            >
              <span className="text-2xl">{l.icon}</span>
              <div>
                <div className="font-semibold text-stone-800 text-sm group-hover:text-[#2d5016] transition-colors">
                  {l.label}
                </div>
                <div className="text-xs text-stone-500">{l.sub}</div>
              </div>
              <span className="ml-auto text-stone-300 group-hover:text-[#2d5016] transition-colors">
                →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
