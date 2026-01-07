
import './App.css'
import Header from './components/Header'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Work from './components/Work'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import GetinTouch from './components/GetinTouch'
import ScrollToTop from './ScrollToTop'

function App() {
  return (
    <div className='dark:bg-gray-950'>
    <Header/>
    <About/>
    <Skills/>
    <Experience/>
    <Work/>
    <Testimonials/>
    <GetinTouch/>
    <Footer/>
    <ScrollToTop/>
    </div>
  )
}

export default App
