import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

// Demonstrates: useEffect, useContext, API Integration, Conditional Rendering
export default function Profile() {
  const { theme } = useTheme();
  const [staff, setStaff] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    fetch('https://randomuser.me/api/?nat=us')
      .then((res) => res.json())
      .then((json) => {
        if (isMounted) {
          setStaff(json.results[0]);
          setLoading(false);
        }
      })
      .catch(() => isMounted && setLoading(false));
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="page">
      <h1>Staff Profile</h1>
      <p>Currently browsing in <strong>{theme}</strong> mode.</p>

      {loading && <p>Loading staff profile…</p>}

      {!loading && staff && (
        <div className="profile-card">
          <img src={staff.picture.large} alt={staff.name.first} />
          <div>
            <h3>{staff.name.first} {staff.name.last}</h3>
            <p>Head Server · {staff.email}</p>
            <p>{staff.location.city}, {staff.location.country}</p>
          </div>
        </div>
      )}

      {!loading && !staff && (
        <p className="empty-state">Couldn't load profile right now.</p>
      )}
    </div>
  );
}
