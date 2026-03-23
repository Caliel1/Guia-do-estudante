import { CalendarEvent } from '../types'

export const calendarEvents: CalendarEvent[] = [
  // MARÇO
  { id: 1,  date: 'Mar 10', label: 'Início do Semestre 2025.1',             type: 'evento'  },
  { id: 2,  date: 'Mar 25', label: 'Prova P1 — Cálculo I',                  type: 'prova'   },
  { id: 3,  date: 'Mar 28', label: 'Prova P1 — Algoritmos e Programação',   type: 'prova'   },

  // ABRIL
  { id: 4,  date: 'Abr 01', label: 'Feriado — Aniversário de Belém',        type: 'feriado' },
  { id: 5,  date: 'Abr 07', label: 'Prova P1 — Engenharia de Software',     type: 'prova'   },
  { id: 6,  date: 'Abr 10', label: 'Semana Acadêmica UNAMA 2025',           type: 'evento'  },
  { id: 7,  date: 'Abr 18', label: 'Feriado — Sexta-feira Santa',           type: 'feriado' },
  { id: 8,  date: 'Abr 21', label: 'Feriado — Tiradentes',                  type: 'feriado' },
  { id: 9,  date: 'Abr 28', label: 'Prazo final — Trancamento de Disciplina', type: 'evento' },

  // MAIO
  { id: 10, date: 'Mai 01', label: 'Feriado — Dia do Trabalho',             type: 'feriado' },
  { id: 11, date: 'Mai 12', label: 'Prova P2 — Cálculo I',                  type: 'prova'   },
  { id: 12, date: 'Mai 15', label: 'Prova P2 — Algoritmos e Programação',   type: 'prova'   },
  { id: 13, date: 'Mai 20', label: 'Feira de Projetos — Engenharia',        type: 'evento'  },
  { id: 14, date: 'Mai 29', label: 'Feriado — Corpus Christi',              type: 'feriado' },

  // JUNHO
  { id: 15, date: 'Jun 05', label: 'Prova P2 — Engenharia de Software',     type: 'prova'   },
  { id: 16, date: 'Jun 12', label: 'Feriado — Dia dos Namorados (facultativo)', type: 'feriado' },
  { id: 17, date: 'Jun 24', label: 'Feriado — São João (PA)',                type: 'feriado' },
  { id: 18, date: 'Jun 27', label: 'Prazo Entrega TCC — Banca Julho',       type: 'evento'  },
  { id: 19, date: 'Jun 30', label: 'Último dia de aulas — Semestre 2025.1', type: 'evento'  },

  // JULHO
  { id: 20, date: 'Jul 07', label: 'Prova Final (PF) — todas as disciplinas', type: 'prova' },
  { id: 21, date: 'Jul 14', label: 'Divulgação de Resultados Finais',       type: 'evento'  },
  { id: 22, date: 'Jul 21', label: 'Início Recesso Acadêmico',              type: 'evento'  },
]

export const eventColors: Record<CalendarEvent['type'], string> = {
  prova:   'border-l-4 border-rose-500 bg-rose-50',
  feriado: 'border-l-4 border-amber-500 bg-amber-50',
  evento:  'border-l-4 border-emerald-500 bg-emerald-50',
}

export const eventBadgeColors: Record<CalendarEvent['type'], string> = {
  prova:   'bg-rose-200 text-rose-700',
  feriado: 'bg-amber-200 text-amber-700',
  evento:  'bg-emerald-200 text-emerald-700',
}
