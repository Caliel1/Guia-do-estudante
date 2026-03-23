import { ServiceItem } from '../types'

export const services: ServiceItem[] = [
  {
    id: 1,
    icon: '📚',
    title: 'Biblioteca',
    description:
      'A Biblioteca da UNAMA oferece acervo físico com mais de 50.000 títulos e acesso digital via Portal Minha Biblioteca. Funcionamento: seg–sex 7h30–22h e sáb 8h–14h. Para retirada de livros, apresente a carteirinha estudantil. Renovações podem ser feitas online pelo portal.',
    tag: 'Acadêmico',
    link: 'https://www.unama.br/biblioteca',
  },
  {
    id: 2,
    icon: '🖥️',
    title: 'Portal AVA',
    description:
      'O Ambiente Virtual de Aprendizagem (AVA) é onde você acessa materiais de aula, realiza atividades, participa de fóruns e acompanha suas notas. Acesse com seu e-mail institucional em ava.unama.br. Em caso de dificuldade de acesso, contate o suporte de TI.',
    tag: 'Online',
    link: 'https://ava.unama.br',
  },
  {
    id: 3,
    icon: '🏛️',
    title: 'Secretaria Acadêmica',
    description:
      'A Secretaria é responsável por matrículas, emissão de histórico, declarações, atestados de matrícula e requerimentos em geral. Atendimento presencial: seg–sex 8h–20h. Atendimento online via portal do aluno 24h. Prazo médio para documentos: 5 dias úteis.',
    tag: 'Administrativo',
    link: 'https://www.unama.br/secretaria',
  },
  {
    id: 4,
    icon: '🔬',
    title: 'Laboratórios',
    description:
      'A UNAMA dispõe de laboratórios de Informática, Física, Química, Biologia, Engenharia e Saúde. Os laboratórios de informática possuem computadores com softwares acadêmicos licenciados. Uso livre fora do horário de aula mediante agendamento na coordenação.',
    tag: 'Infraestrutura',
    link: '#',
  },
  {
    id: 5,
    icon: '📋',
    title: 'Regulamento Acadêmico',
    description:
      'O Regulamento Acadêmico define as normas de frequência (mínimo 75%), critérios de avaliação, prazos para trancamento, aproveitamento de disciplinas e regime disciplinar. A leitura completa é obrigatória e o desconhecimento das normas não exime o aluno de responsabilidades.',
    tag: 'Normas',
    link: 'https://www.unama.br/regulamento',
  },
  {
    id: 6,
    icon: '🎓',
    title: 'Monitoria',
    description:
      'O Programa de Monitoria seleciona alunos com alto desempenho para apoiar colegas em disciplinas com maior índice de reprovação. As monitorias são gratuitas e ocorrem semanalmente. Para participar como monitor, procure a coordenação do seu curso com histórico escolar.',
    tag: 'Acadêmico',
    link: '#',
  },
  {
    id: 7,
    icon: '💰',
    title: 'Financeiro & Bolsas',
    description:
      'O setor financeiro gerencia mensalidades, negociações de débitos e informações sobre bolsas (PROUNI, FIES, Bolsa UNAMA). Atendimento: seg–sex 8h–18h. Para renegociação de dívidas, agende um atendimento online pelo portal. Documentos necessários: RG, CPF e comprovante de renda.',
    tag: 'Administrativo',
    link: '#',
  },
  {
    id: 8,
    icon: '🏋️',
    title: 'Espaço Esportivo',
    description:
      'A UNAMA oferece quadras poliesportivas, academia e espaço de convivência disponíveis para alunos matriculados. Funcionamento: seg–sex 6h–22h e sáb 8h–16h. É necessário apresentar a carteirinha estudantil. Aulas de ginástica e esportes coletivos são organizadas pela coordenação de extensão.',
    tag: 'Infraestrutura',
    link: '#',
  },
  {
    id: 9,
    icon: '🧑‍⚕️',
    title: 'Apoio Psicopedagógico',
    description:
      'O Núcleo de Apoio Psicopedagógico (NAPP) oferece atendimento gratuito a alunos com dificuldades de aprendizagem, adaptação à vida universitária ou questões emocionais. Agendamentos pelo e-mail napp@unama.br. Os atendimentos são sigilosos e realizados por profissionais especializados.',
    tag: 'Acadêmico',
    link: '#',
  },
]

export const SERVICE_TAGS = ['Todos', 'Acadêmico', 'Online', 'Administrativo', 'Infraestrutura', 'Normas']

export const tagColors: Record<string, string> = {
  Acadêmico:      'bg-emerald-100 text-emerald-800',
  Online:         'bg-blue-100 text-blue-800',
  Administrativo: 'bg-amber-100 text-amber-800',
  Infraestrutura: 'bg-violet-100 text-violet-800',
  Normas:         'bg-rose-100 text-rose-800',
}
