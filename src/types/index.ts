export interface ServiceItem {
  id: number
  icon: string
  title: string
  description: string
  tag: string
  link: string
}

export interface CalendarEvent {
  id: number
  date: string
  label: string
  type: 'prova' | 'feriado' | 'evento'
}

export interface FAQ {
  id: number
  question: string
  answer: string
}
