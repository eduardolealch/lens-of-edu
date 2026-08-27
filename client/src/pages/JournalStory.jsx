import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function JournalStory() {

    // Get the slug from the URL
    const { slug } = useParams();

// Store the Journal story received from the backend
    const [story, setStory] = useState(null);

    // Store an error message if the Journal story cannot be found
    const [error, setError] = useState('');

    // Load the specific Journal story when the page loads
    useEffect(() => {

        // Request the Journal story that matches the slug in the URL
        const fetchStory = async () => {

            // Send a GET request to the backend using the slug
            const response = await fetch(
                `http://localhost:3000/api/journal/${slug}`
            );

            // Convert the JSON response into JavaScript data
            const data = await response.json();

            // Stop and show an error if the story was not found
            if (!response.ok) {
                setError(data.message);
                return;
            }

            // Save the Journal story in React state
            setStory(data);

        };

        // Run the function that gets the Journal story
        fetchStory();

    }, [slug]);


    // Show an error message if the Journal story cannot be found
    if (error) {
        return (
            <main>
                <p>{error}</p>
            </main>
        );
    }


    // Show a loading message while the story is being fetched
    if (!story) {
        return (
            <main>
                <p>Loading story...</p>
            </main>
        );
    }

    return (
        <main>
            <article>

                <header>
                    <p>Journal</p>

                    <h1>{story.title}</h1>

                    {story.subtitle && (
                        <p>{story.subtitle}</p>
                    )}

                    <p>
                        {story.principle?.name}
                        {story.location && ` · ${story.location}`}
                    </p>
                </header>

                <section>
                    <p>{story.introduction}</p>
                </section>

                <section>
                    <h2>Decode</h2>
                    <p>{story.decode}</p>
                </section>

                <section>
                    <h2>The Principle</h2>
                    <h3>{story.principle?.name}</h3>
                    <p>{story.principle?.content}</p>
                </section>

                <section>
                    <h2>Engineer Life</h2>
                    <p>{story.engineerLife}</p>
                </section>

            </article>
        </main>
    )
}

export default JournalStory