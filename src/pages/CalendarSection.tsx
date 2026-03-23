import { useState } from 'react'
import { CalendarEvent } from '../types'
import { calendarEvents, eventColors, eventBadgeColors } from '../data/calendar'

type FilterType = 'todos' | CalendarEvent['type']

const legend: { type: FilterType; label: string }[] = [
  { type: 'todos',   label: 'Todos'    },
  { type: 'prova',   label: 'Provas'   },
  { type: 'feriado', label: 'Feriados' },
  { type: 'evento',  label: 'Eventos'  },
]

export default function CalendarSection() {
  const [filter, setFilter] = useState<FilterType>('todos')

  const filtered =
    filter === 'todos'
      ? calendarEvents
      : calendarEvents.filter((e) => e.type === filter)

  return (
    <section id="calendar" className="py-14 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-extrabold text-stone-800 mb-1">
          Calendário Acadêmico
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          Datas de provas, feriados e eventos do semestre.
        </p>

        {/* Filtro de tipo */}
        <div className="flex flex-wrap gap-2 mb-6">
          {legend.map((l) => (
            <button
              key={l.type}
              onClick={() => setFilter(l.type)}
              className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all ${
                filter === l.type
                  ? 'bg-stone-800 text-white border-stone-800'
                  : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-100'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        {/* Lista de eventos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((ev) => (
            <div
              key={ev.id}
              className={`rounded-xl px-4 py-3 flex items-center gap-4 ${eventColors[ev.type]}`}
            >
              <span className="text-xs font-bold text-stone-500 w-14 shrink-0">
                {ev.date}
              </span>
              <span className="text-sm font-medium text-stone-700">{ev.label}</span>
              <span
                className={`ml-auto text-xs font-semibold capitalize px-2 py-0.5 rounded-full ${eventBadgeColors[ev.type]}`}
              >
                {ev.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
