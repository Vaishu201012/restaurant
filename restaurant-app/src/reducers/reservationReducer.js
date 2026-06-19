// Reducer for managing the list of reservations (CRUD operations)
// Demonstrates: useReducer
export const initialReservations = [
  { id: 1, name: 'Aarav Mehta', date: '2026-06-25', time: '19:00', guests: 2 },
  { id: 2, name: 'Priya Nair', date: '2026-06-26', time: '20:30', guests: 4 },
];

export function reservationReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { ...action.payload, id: Date.now() }];
    case 'UPDATE':
      return state.map((r) =>
        r.id === action.payload.id ? { ...r, ...action.payload } : r
      );
    case 'DELETE':
      return state.filter((r) => r.id !== action.payload.id);
    default:
      return state;
  }
}
