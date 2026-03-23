export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#2d5016] text-white py-20 px-4"
    >
      {/* Decorative circles */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/5" />
      <div className="absolute bottom-0 left-1/4 w-40 h-40 rounded-full bg-white/5" />

      <div className="relative max-w-6xl mx-auto">
        <span className="inline-block mb-3 px-3 py-1 bg-white/15 text-white/90 text-xs font-medium rounded-full tracking-widest uppercase">
          Bem-vindo à UNAMA
        </span>

        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 max-w-2xl">
          Tudo que você precisa para começar bem sua jornada acadêmica.
        </h1>

        <p className="text-white/75 max-w-xl text-base mb-8">
          Serviços, calendário, links úteis e orientações essenciais para novos
          alunos — tudo em um só lugar.
        </p>

        <div className="flex flex-wrap gap-4">
          {[
            { value: '9',  label: 'Serviços' },
            { value: '22', label: 'Eventos no calendário' },
            { value: '8',  label: 'Dúvidas respondidas' },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 rounded-xl px-5 py-3 text-center">
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-white/70 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
