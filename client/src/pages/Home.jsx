// Reusable components used on the Home page
import ContentCard from "../components/ContentCard.jsx";
import PhotoCard from "../components/PhotoCard.jsx";

function Home() {

    // Temporary photography data.
    // Later this will come from the backend/database instead of being hardcoded here.
    const photographyLocations = ['Ecuador', 'Italy', 'San Diego']


    return (
        <main>

            {/* Main introduction / hero section */}
            <section className="hero">
                <h1>Lens of Edu</h1>
                <p>The world is the greatest classroom.</p>
                <p>Decode → Find the Principle → Engineer Life</p>
            </section>


            {/* Reuse ContentCard and pass different information through props */}
            {/* Guayaco: "Mismo molde, pero métele estos datos" */}
            <ContentCard
                category="Featured Journey"
                title="Growing up between cacao and the Ecuadorian coast"
                description="A story shaped by family, culture, food, and the places that first taught me how to see the world."
            />

            <ContentCard
                category="From the Journal"
                title="Life Is the Main Project"
                description="A reflection on why experiences, curiosity, relationships, and meaningful creation matter more than endless optimization."
            />


            {/* Photography section */}
            <section className="photography-section">
                <h2>Photography</h2>
                <p>Selected visual stories from places that shaped the journey.</p>

                <div className="photography-grid">
                    {/*
                        Go through every location in photographyLocations
                        and create one PhotoCard for each one.

                        Guayaco: "Por cada location, créame una tarjeta"
                    */}
                    {photographyLocations.map((location) => (
                        <PhotoCard
                            // key helps React keep track of each item in the list
                            key={location}

                            // Send the current location to PhotoCard as a prop
                            location={location}
                        />
                    ))}
                </div>
            </section>


            {/* Featured project section */}
            <section className="featured-project">
                <h2>Featured Project</h2>
                <h3>San Carlos Cacao</h3>
                <p>
                    Family history → Curiosity → Learning → Experimentation → Project
                </p>
            </section>

        </main>
    )
}

export default Home