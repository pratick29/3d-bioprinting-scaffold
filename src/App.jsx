import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Technology from './components/Technology'
import BioprintingAnimation from './components/BioprintingAnimation'
import BiomimeticScaffold from './components/BiomimeticScaffold'
import GCodeGenerator from './components/GCodeGenerator'
import Statistics from './components/Statistics'
import MaterialsLibrary from './components/MaterialsLibrary'
import Process from './components/Process'
import Applications from './components/Applications'
import Research from './components/Research'
import Team from './components/Team'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Statistics />
      <Technology />
      <BioprintingAnimation />
      <BiomimeticScaffold />
      <GCodeGenerator />
      <MaterialsLibrary />
      <Process />
      <Applications />
      <Research />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App

