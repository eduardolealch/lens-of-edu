import { Link } from 'react-router-dom'

function JournalCard({ story }) {

    return (
        <article>
            <h2>
                <Link to={`/journal/${story.slug}`}>
                    {story.title}
                </Link>
            </h2>

            {story.subtitle && (
                <p>{story.subtitle}</p>
            )}

            <p>{story.category}</p>

            {story.location && (
                <p>{story.location}</p>
            )}

            <p>{story.principle?.name}</p>
        </article>
    )
}

export default JournalCard