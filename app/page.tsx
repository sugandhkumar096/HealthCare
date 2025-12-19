import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Services from '../components/Services'
import About from '../components/About'
import Doctors from '../components/Doctors'
import Appointment from '../components/Appointment'

export default function Home() {
    return (
        <main>
            <Navbar />
            <Hero />
            <Services />
            <About />
            <Doctors />
            <Appointment />
            <Footer />
        </main>
    )
}
