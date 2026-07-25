import Nav from '../components/Nav'
import Footer from '../components/Footer'
import CursorGlow from '../components/CursorGlow'
import CustomCursor from '../components/CustomCursor'
import ScrollProgress from '../components/ScrollProgress'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import SelectedWork from '../sections/SelectedWork'
import Manifesto from '../sections/Manifesto'
import Process from '../sections/Process'
import LeadForm from '../sections/LeadForm'

export default function Landing() {
  return (
    <>
      {/* Ambient layer sits at z-0; everything below is lifted above it. */}
      <CursorGlow />
      <CustomCursor />
      <ScrollProgress />

      <div className="grain relative z-10">
        <Nav />
        <main id="main">
          <Hero />
          <Services />
          <SelectedWork />
          <Manifesto />
          <Process />
          <LeadForm />
        </main>
        <Footer />
      </div>
    </>
  )
}
