import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { SensoryMenu } from './components/sections/SensoryMenu'
import { Story } from './components/sections/Story'
import { Branches } from './components/sections/Branches'
import { Contact } from './components/sections/Contact'

function App() {
  return (
    <div className="marble-bg min-h-screen">
      <Header />
      <main>
        <Hero />
        <SensoryMenu />
        <Story />
        <Branches />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
