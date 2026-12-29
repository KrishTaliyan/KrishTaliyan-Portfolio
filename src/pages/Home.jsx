import About from '../components/About'
import Certifications from '../components/Certifications'
import Contact from '../components/Contact'
import Featured from '../components/Featured'
import Hero from '../components/Hero'
import Journey from '../components/Journey'
import MoreProjects from '../components/MoreProjects'
import Page from '../components/Page'
import Skills from '../components/Skills'

export default function Home() {
  return (
    <Page onHome>
      <Hero />
      <Featured />
      <MoreProjects />
      <Skills />
      <Journey />
      <About />
      <Certifications />
      <Contact />
    </Page>
  )
}
