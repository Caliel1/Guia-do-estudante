import { useState } from 'react'
import { FAQ } from '../types'

interface FAQItemProps {
  faq: FAQ
}

export default function FAQItem({ faq }: FAQItemProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border border-stone-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-stone-50 transition-colors"
      >
        <span className="font-semibold text-stone-800 text-sm pr-4">
          {faq.question}
        </span>
        <span
          className={`text-[#2d5016] font-bold text-lg transition-transform duration-200 ${
            open ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>

      {open && (
        <div className="px-5 pb-4 bg-stone-50 text-stone-600 text-sm leading-relaxed border-t border-stone-100">
          {faq.answer}
        </div>
      )}
    </div>
  )
}
