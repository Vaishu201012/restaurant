import { useReducer, useState } from 'react';
import ReservationForm from '../components/ReservationForm';
import ReservationList from '../components/ReservationList';
import { reservationReducer, initialReservations } from '../reducers/reservationReducer';

// Demonstrates: useReducer, CRUD Operations
export default function Reservations() {
  const [reservations, dispatch] = useReducer(reservationReducer, initialReservations);
  const [editing, setEditing] = useState(null);

  const handleSubmit = (form) => {
    if (editing) {
      dispatch({ type: 'UPDATE', payload: { ...form, id: editing.id } });
      setEditing(null);
    } else {
      dispatch({ type: 'ADD', payload: form });
    }
  };

  const handleDelete = (id) => dispatch({ type: 'DELETE', payload: { id } });

  return (
    <div className="page">
      <h1>Reservations</h1>
      <p>Manage upcoming bookings — add, edit, or cancel a table below.</p>
      <div className="reservations-grid">
        <ReservationForm
          onSubmit={handleSubmit}
          editing={editing}
          onCancelEdit={() => setEditing(null)}
        />
        <ReservationList
          reservations={reservations}
          onEdit={setEditing}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}
