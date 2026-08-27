// // Import React tools for storing data and running code when the page loads
// import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'

// Components
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'

// Pages
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Journey from './pages/Journey.jsx'
import Projects from './pages/Projects.jsx'
import Photography from './pages/Photography.jsx'
import Journal from './pages/Journal.jsx'
import JournalStory from './pages/JournalStory.jsx'
import Guides from './pages/Guides.jsx'
import Contact from './pages/Contact.jsx'


// Styles
import './App.css'

function App() {

    // Test Back end connection with front end - week 1
    // Store the message received from the backend
    // Guayaco: "Guárdame aquí lo que me mande el backend"
    // const [message, setMessage] = useState('');

    // Ask the backend for the API health message when the page loads
    // useEffect(() => {
    //
    //     // Guayaco: "Oe backend, anda y tráeme esto"
    //     fetch('http://localhost:3000/api/health')
    //
    //         // Open the response and read the JSON inside
    //         // Guayaco: "Abre el paquete"
    //         .then((response) => response.json())
    //
    //         // Save the backend message into React state
    //         // Guayaco: "Belleza, guarda el mensaje"
    //         .then((data) => setMessage(data.message))

    // }, [])

    return (
        <>
            <Header/>
            <Routes>
                <Route path="/" element={<Home />}/>
                <Route path="/about" element={<About />}/>
                <Route path="/journey" element={<Journey />}/>
                <Route path="/projects" element={<Projects />}/>
                <Route path="/photography" element={<Photography />}/>
                <Route path="/journal" element={<Journal />}/>
                <Route path="/journal/:slug" element={<JournalStory />}/>
                <Route path="/guides" element={<Guides />}/>
                <Route path="/contact" element={<Contact />}/>

            </Routes>

            <Footer/>

        </>
    )
}

export default App