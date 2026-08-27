import { useEffect, useState } from 'react'

import JournalCard from '../components/JournalCard'

function Journal() {

    // Store the Journal stories received from the backend
    const [stories, setStories] = useState([])

    // Load the published Journal stories when the page first loads
    useEffect(() => {

        // Request the Journal data from our Express API
        const fetchStories = async () => {

            // Send a GET request to the backend
            const response = await fetch('http://localhost:3000/api/journal');

            // Convert the JSON response into JavaScript data
            const data = await response.json();

            // Save the Journal stories in React state
            setStories(data);

        };

        // Run the function that gets the Journal stories
        fetchStories();

    }, []);

    return (
        <main>
            <h1>Journal</h1>
            <p>Stories, reflections, and principles discovered along the way.</p>

            {/* Go through each Journal story and display its information */}
            {stories.map((story) => (
                <JournalCard
                    key={story._id}
                    story={story}
                />
            ))}

        </main>
    )
}

export default Journal