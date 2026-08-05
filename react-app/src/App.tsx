import './App.css'
import Footer from './component/Footer'
import Game from './component/Game'
import Hero from './component/Hero'
import { Navbar } from './component/Navbar'

const App = () => {
  return (
    <>
    <section>
      <img className='background-img' src="https://i.pinimg.com/1200x/95/a6/ba/95a6ba3b6ea2143b424bd4602b1ac9b9.jpg" alt="" />\
      <div className='container'>
        <Navbar />
        <Hero />
      </div>
    </section>
      <Game />
      <Footer />
    </>
  )
}

export default App