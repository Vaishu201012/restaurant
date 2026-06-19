// Reusable, presentational component driven entirely by props.
export default function DishCard({ name, image, area, instructions }) {
  return (
    <div className="dish-card">
      {image && <img src={image} alt={name} loading="lazy" />}
      <div className="dish-card-body">
        <h3>{name}</h3>
        {area && <span className="tag">{area}</span>}
        {instructions && (
          <p>{instructions.slice(0, 110)}{instructions.length > 110 ? '…' : ''}</p>
        )}
      </div>
    </div>
  );
}
