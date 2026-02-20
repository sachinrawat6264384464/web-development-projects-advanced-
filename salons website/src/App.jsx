import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Services from './components/Services';
import About from './components/About';
import Feedback from './components/Feedback';
import Gallery from './components/Gallery';
import Map from './components/Map';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: 'ease-in-out',
            once: true,
            offset: 100,
        });
    }, []);

    return (
        <div className="min-h-screen overflow-x-hidden selection:bg-premium-pink selection:text-white">
            <Navbar />
            <Hero />
            <Marquee />
            <Services />
            <About />
            <Gallery />
            <Feedback />
            <Map />
            <ContactForm />
            <Footer />
        </div>
    );
}

export default App;
