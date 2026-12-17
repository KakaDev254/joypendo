import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import Approach from './components/Approach'
import Industries from './components/Industries'
import Insights from './components/Insights'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <WhyChoose />
        <Approach />
        <Industries />
        <Contact />
        <Insights />
        
      </main>
      <Footer />
    </>
  )
}