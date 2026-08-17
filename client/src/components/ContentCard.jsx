function ContentCard({ category, title, description }) {
    return (
        <section className="content-card">
            <h2>{category}</h2>
            <h3>{title}</h3>
            <p>{description}</p>
        </section>
    )
}

export default ContentCard