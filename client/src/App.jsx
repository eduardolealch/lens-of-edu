// Import React tools for storing data and running code when the page loads
import { useEffect, useState } from 'react'
import './App.css'

function App() {

    // Store the message received from the backend
    // Guayaco: "Guárdame aquí lo que me mande el backend"
    const [message, setMessage] = useState('');

    // Ask the backend for the API health message when the page loads
    useEffect(() => {

        // Guayaco: "Oe backend, anda y tráeme esto"
        fetch('http://localhost:3000/api/health')

            // Open the response and read the JSON inside
            // Guayaco: "Abre el paquete"
            .then((response) => response.json())

            // Save the backend message into React state
            // Guayaco: "Belleza, guarda el mensaje"
            .then((data) => setMessage(data.message))

    }, [])

    return (
        <main>
            <h1>Lens of Edu</h1>
            <p>The world is the greatest classroom.</p>

            {/* Show what the backend sent us */}
            <p>{message}</p>
        </main>
    )
}

export default App