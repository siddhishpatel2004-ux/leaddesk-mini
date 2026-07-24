import Nav from '../components/Nav'
import Footer from '../components/Footer'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import Process from '../sections/Process'
import LeadForm from '../sections/LeadForm'

export default function Landing() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Process />
        <LeadForm />
      </main>
      <Footer />
    </>
  )
}
