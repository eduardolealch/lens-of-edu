// Import React hooks to store project data and load it from the API
import { useEffect, useState } from 'react'

function Projects() {

    // Store the projects received from the backend
    const [projects, setProjects] = useState([])

    // Load the projects from the backend when the page first loads
    useEffect(() => {

        // Request the project data from our Express API
        const fetchProjects = async () => {

            // Send a GET request to the backend
            const response = await fetch('http://localhost:3000/api/projects');

            // Convert the JSON response into JavaScript data
            const data = await response.json();

            // Save the project data in React state
            setProjects(data);

        };

        // Run the function that gets the projects
        fetchProjects();

    }, []);


    return (
        <main>
            <h1>Projects</h1>
            <p>Projects that emerged from curiosity and experience.</p>

            {/* Go through each project and display its information */}
            {projects.map((project) => (
                <div key={project._id}>
                    <h2>{project.title}</h2>
                    <p>{project.category}</p>
                    <p>{project.description}</p>
                    <p>{project.status}</p>
                </div>
            ))}
        </main>
    )
}

export default Projects