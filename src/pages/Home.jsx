import { Suspense } from 'react'
import About from '../components/About'
import Achievements from '../components/Achievements'
import Contact from '../components/Contact'
import Flagship from '../components/Flagship'
import Hero from '../components/Hero'
import Journey from '../components/Journey'
import Page from '../components/Page'
import Projects from '../components/Projects'
import Skills from '../components/Skills'

// Each section sits in its own Suspense, so React wakes them up one by one instead of in one long task.
const sections = [Hero, About, Flagship, Projects, Skills, Journey, Achievements, Contact]

export default function Home() {
  return (
    <Page onHome>
      {sections.map((Section, i) => (
        <Suspense key={i}>
          <Section />
        </Suspense>
      ))}
    </Page>
  )
}
