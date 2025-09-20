export default function ProjectCard({ title, description, url}) {
    return (
        <article style={{ border: "1px solid #ccc", padding: "12px", margin: "12px 0"}}>
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={url} target="_blank" rel="noreferrer">
                View Project
            </a>
        </article>
    );
}