import { faqs } from '../data/faqs'
import FAQItem from '../components/FAQItem'

export default function FAQSection() {
  return (
    <section id="faq" className="py-14 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-extrabold text-stone-800 mb-1">
          Dúvidas Frequentes
        </h2>
        <p className="text-stone-500 text-sm mb-6">
          Respostas para as perguntas mais comuns dos calouros.
        </p>

        <div className="flex flex-col gap-3">
          {faqs.map((faq) => (
            <FAQItem key={faq.id} faq={faq} />
          ))}
        </div>
      </div>
    </section>
  )
}
