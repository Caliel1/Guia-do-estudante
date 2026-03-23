import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import ServicesSection from './pages/ServicesSection'
import CalendarSection from './pages/CalendarSection'
import LinksSection from './pages/LinksSection'
import FAQSection from './pages/FAQSection'

export default function App() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <Header onNavClick={scrollTo} />
      <Hero />
      <ServicesSection />
      <CalendarSection />
      <LinksSection />
      <FAQSection />
      <Footer />
    </div>
  )
}
