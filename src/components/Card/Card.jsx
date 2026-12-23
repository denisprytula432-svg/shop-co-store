import './Card.css'

function Card({ image, title, date, length }) {
  return (
    <div className="film-card">
      <img src={image} alt={title} className="film-image" />
      <div className="film-info">
        <h3>{title}</h3>
        <p> {date}</p>
        <p> {length}</p>
      </div>
    </div>
  )
}

export default Card