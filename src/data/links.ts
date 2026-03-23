export interface UsefulLink {
  icon: string
  label: string
  sub: string
  href: string
}

export const usefulLinks: UsefulLink[] = [
  {
    icon: '🎓',
    label: 'Portal AVA',
    sub: 'Acesse aulas, materiais e notas online',
    href: 'https://ava.unama.br',
  },
  {
    icon: '📖',
    label: 'Biblioteca Virtual',
    sub: 'Minha Biblioteca — acervo digital completo',
    href: 'https://www.unama.br/biblioteca',
  },
  {
    icon: '📝',
    label: 'Portal do Aluno',
    sub: 'Requerimentos, documentos e histórico',
    href: 'https://www.unama.br/portal-aluno',
  },
  {
    icon: '💬',
    label: 'Ouvidoria',
    sub: 'Sugestões, reclamações e elogios',
    href: 'https://www.unama.br/ouvidoria',
  },
  {
    icon: '🗓️',
    label: 'Calendário Acadêmico',
    sub: 'PDF oficial do semestre 2025.1',
    href: 'https://www.unama.br/calendario',
  },
  {
    icon: '💻',
    label: 'Suporte de TI',
    sub: 'Problemas com acesso ao AVA ou e-mail',
    href: 'mailto:ti@unama.br',
  },
  {
    icon: '💰',
    label: 'Central Financeira',
    sub: 'Boletos, bolsas e negociação de débitos',
    href: 'https://www.unama.br/financeiro',
  },
  {
    icon: '🧑‍⚕️',
    label: 'NAPP',
    sub: 'Apoio psicopedagógico gratuito',
    href: 'mailto:napp@unama.br',
  },
  {
    icon: '📞',
    label: 'Central de Atendimento',
    sub: '0800 724 2300 — seg–sex 8h–20h',
    href: 'tel:08007242300',
  },
]
