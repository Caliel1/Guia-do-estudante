import { useState } from 'react'
import { ServiceItem } from '../types'
import { tagColors } from '../data/services'

interface ServiceCardProps {
  item: ServiceItem
}

export default function ServiceCard({ item }: ServiceCardProps) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col gap-3 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <span className="text-3xl">{item.icon}</span>
        <span
          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
            tagColors[item.tag] ?? 'bg-stone-100 text-stone-600'
          }`}
        >
          {item.tag}
        </span>
      </div>

      <h3 className="font-bold text-stone-800 text-base">{item.title}</h3>

      <p className={`text-stone-500 text-sm leading-relaxed ${expanded ? '' : 'line-clamp-2'}`}>
        {item.description}
      </p>

      <button
        onClick={() => setExpanded(!expanded)}
        className="self-start text-xs text-[#2d5016] font-semibold hover:underline"
      >
        {expanded ? 'Ver menos ▲' : 'Ver mais ▼'}
      </button>
    </div>
  )
}
