
import './App.css'
import Header from './components/Header/Header'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Work from './components/Work/Work'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/Footer/Footer'
import GetinTouch from './components/GetinTouch/GetinTouch'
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
