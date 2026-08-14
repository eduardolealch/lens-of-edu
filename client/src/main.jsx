// Import StrictMode to help catch potential problems while developing
import { StrictMode } from 'react'

// Import createRoot to connect React to the HTML page
import { createRoot } from 'react-dom/client'

// Import the general styles for the website
import './index.css'

// Import our main App component
import App from './App.jsx'


// Find the "root" div in index.html and let React take control of it
// Guayaco: "Oe React, esta parte del HTML es tuya"
createRoot(document.getElementById('root')).render(

    // Helps detect problems during development
    <StrictMode>

        {/* Load our App inside the root */}
        {/* Guayaco: "Aquí mete Lens of Edu" */}
        <App />

    </StrictMode>,
)