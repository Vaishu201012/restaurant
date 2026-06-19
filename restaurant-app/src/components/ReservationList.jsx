// Demonstrates: List Rendering, Conditional Rendering, Props
export default function ReservationList({ reservations, onEdit, onDelete }) {
  if (reservations.length === 0) {
    return <p className="empty-state">No reservations yet. Book the first table above.</p>;
  }

  return (
    <ul className="reservation-list">
      {reservations.map((r) => (
        <li key={r.id} className="reservation-item">
          <div>
            <strong>{r.name}</strong>
            <span> · {r.date} at {r.time} · {r.guests} guest{r.guests > 1 ? 's' : ''}</span>
          </div>
          <div className="item-actions">
            <button onClick={() => onEdit(r)} className="btn-link">Edit</button>
            <button onClick={() => onDelete(r.id)} className="btn-link danger">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
