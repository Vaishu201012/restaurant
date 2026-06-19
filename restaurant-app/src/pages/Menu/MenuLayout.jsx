import { NavLink, Outlet } from 'react-router-dom';

const categories = [
  { slug: 'starters', label: 'Starters', api: 'Starter' },
  { slug: 'mains', label: 'Main Courses', api: 'Pasta' },
  { slug: 'desserts', label: 'Desserts', api: 'Dessert' },
];

// Demonstrates: Nested Routing (Menu -> Menu/:category)
export default function MenuLayout() {
  return (
    <div className="page">
      <h1>Our Menu</h1>
      <p>Browse by category — each section pulls live dish ideas to inspire our specials.</p>
      <div className="menu-tabs">
        {categories.map((c) => (
          <NavLink
            key={c.slug}
            to={`/menu/${c.slug}`}
            className={({ isActive }) => (isActive ? 'menu-tab active' : 'menu-tab')}
          >
            {c.label}
          </NavLink>
        ))}
      </div>
      <div className="menu-content">
        <Outlet />
      </div>
    </div>
  );
}

export { categories };
