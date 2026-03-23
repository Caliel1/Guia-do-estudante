import { useState } from 'react'
import { services, SERVICE_TAGS } from '../data/services'
import ServiceCard from '../components/ServiceCard'

export default function ServicesSection() {
  const [activeTag, setActiveTag] = useState('Todos')

  const filtered =
    activeTag === 'Todos'
      ? services
      : services.filter((s) => s.tag === activeTag)

  return (
    <section id="services" className="py-14 px-4 bg-stone-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-extrabold text-stone-800 mb-1">
          Serviços & Atividades
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          Filtre por categoria para encontrar o que precisa rapidamente.
        </p>

        {/* Filtro de tags */}
        <div className="flex flex-wrap gap-2 mb-8">
          {SERVICE_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                activeTag === tag
                  ? 'bg-[#2d5016] text-white border-[#2d5016]'
                  : 'bg-white text-stone-600 border-stone-300 hover:border-[#2d5016] hover:text-[#2d5016]'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Renderização dinâmica dos cards */}
        {filtered.length === 0 ? (
          <p className="text-stone-400 text-sm">Nenhum serviço encontrado.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <ServiceCard key={item.id} item={item} />
            ))}
          </div>
        )}

        <p className="mt-4 text-xs text-stone-400">
          Exibindo {filtered.length} de {services.length} serviços
        </p>
      </div>
    </section>
  )
}
