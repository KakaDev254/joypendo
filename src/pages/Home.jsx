import Hero from '../components/Hero'
import Intro from '../components/Intro'
import Services from '../components/Services'
import WhyChoose from '../components/WhyChoose'
import Approach from '../components/Approach'
import Industries from '../components/Industries'
import Insights from '../components/Insights'
import Contact from '../components/Contact'

export default function Home() {
  return (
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
  )
}