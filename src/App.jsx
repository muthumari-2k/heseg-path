import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Classes from './components/Classes'
import WhyChoose from './components/WhyChoose'
import Approach from './components/Approach'
import Schedule from './components/Schedule'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Classes />
        <WhyChoose />
        <Approach />
        <Schedule />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
