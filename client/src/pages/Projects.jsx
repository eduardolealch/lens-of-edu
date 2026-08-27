// Import React hooks to store project data and load it from the API
import { useEffect, useState } from 'react'

function Projects() {

    // Store the projects received from the backend
    const [projects, setProjects] = useState([])

    // Store the information entered into the new project form
    const [newProject, setNewProject] = useState({
        title: '',
        category: '',
        description: '',
        status: ''
    })

    const [editingProject, setEditingProject] = useState(null)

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

    // Update the newProject state whenever the user types in a form field
    const handleChange = (event) => {

        setNewProject({
            ...newProject,
            [event.target.name]: event.target.value
        });

    };

    // Update the editingProject state whenever the user changes an edit field
    const handleEditChange = (event) => {

        setEditingProject({
            ...editingProject,
            [event.target.name]: event.target.value
        });

    };

    // Send the new project to the backend
    const handleSubmit = async (event) => {

        // Prevent the browser from refreshing the page
        event.preventDefault();

        // Send the new project to the Express API
        const response = await fetch('http://localhost:3000/api/projects', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newProject)
        });

        // Convert the created project response into JavaScript data
        const createdProject = await response.json();

        // Stop if the backend returns an error
        if (!response.ok) {
            alert(createdProject.message);
            return;
        }

        // Add the newly created project to the projects already on the page
        setProjects([...projects, createdProject]);

        // Clear the form after the project is created
        setNewProject({
            title: '',
            category: '',
            description: '',
            status: ''
        });

    };

    // Send the edited project to the backend
    const handleEditSubmit = async (event) => {

        // Prevent the browser from refreshing the page
        event.preventDefault();

        // Send the updated project to the Express API
        const response = await fetch(
            `http://localhost:3000/api/projects/${editingProject._id}`,
            {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(editingProject)
            }
        );

        // Convert the updated project response into JavaScript data
        const updatedProject = await response.json();

        // Replace the old project with the updated one in React state
        setProjects(
            projects.map((project) =>
                project._id === updatedProject._id
                    ? updatedProject
                    : project
            )
        );

        // Close the edit form
        setEditingProject(null);

    };


    // Delete a project from the backend
    const handleDelete = async (projectId) => {

        // Ask the user to confirm before deleting
        const confirmed = window.confirm(
            'Are you sure you want to delete this project?'
        );

        // Stop if the user cancels
        if (!confirmed) {
            return;
        }

        // Send a DELETE request for the selected project
        await fetch(`http://localhost:3000/api/projects/${projectId}`, {
            method: 'DELETE'
        });

        // Remove the deleted project from React state
        setProjects(
            projects.filter((project) => project._id !== projectId)
        );

    };



    return (
        <main>
            <h1>Projects</h1>
            <p>Projects that emerged from curiosity and experience.</p>

            {/*Add Project Form*/}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={newProject.title}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={newProject.category}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={newProject.description}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="status"
                    placeholder="Status"
                    value={newProject.status}
                    onChange={handleChange}
                />

                <button type="submit">Add Project</button>
            </form>


            {/*Edit*/}
            {editingProject && (
                <form onSubmit={handleEditSubmit}>
                    <input
                        type="text"
                        name="title"
                        value={editingProject.title}
                        onChange={handleEditChange}
                    />

                    <input
                        type="text"
                        name="category"
                        value={editingProject.category}
                        onChange={handleEditChange}
                    />

                    <input
                        type="text"
                        name="description"
                        value={editingProject.description}
                        onChange={handleEditChange}
                    />

                    <input
                        type="text"
                        name="status"
                        value={editingProject.status}
                        onChange={handleEditChange}
                    />

                    <button type="submit">Save Changes</button>
                </form>
            )}

            {/* Go through each project and display its information */}
            {projects.map((project) => (
                <div key={project._id}>
                    <h2>{project.title}</h2>
                    <p>{project.category}</p>
                    <p>{project.description}</p>
                    <p>{project.status}</p>

                    <button onClick={() => setEditingProject(project)}>
                        Edit
                    </button>

                    <button onClick={() => handleDelete(project._id)}>
                        Delete
                    </button>
                </div>
            ))}
        </main>
    )
}

export default Projects