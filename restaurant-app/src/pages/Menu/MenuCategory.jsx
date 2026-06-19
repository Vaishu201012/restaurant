import { useParams, useSearchParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import DishCard from '../../components/DishCard';
import { categories } from './MenuLayout';

// Demonstrates: useParams, useSearchParams, API Integration, Custom Hooks,
// List Rendering, Conditional Rendering
export default function MenuCategory() {
  const { category } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort') || 'az';

  const meta = categories.find((c) => c.slug === category);
  const apiCategory = meta ? meta.api : 'Starter';

  const { data, loading, error } = useFetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${apiCategory}`
  );

  let meals = data?.meals || [];
  meals = [...meals].sort((a, b) =>
    sort === 'za'
      ? b.strMeal.localeCompare(a.strMeal)
      : a.strMeal.localeCompare(b.strMeal)
  );

  return (
    <div>
      <div className="menu-toolbar">
        <h2>{meta ? meta.label : 'Category not found'}</h2>
        <label>
          Sort:
          <select value={sort} onChange={(e) => setSearchParams({ sort: e.target.value })}>
            <option value="az">A → Z</option>
            <option value="za">Z → A</option>
          </select>
        </label>
      </div>

      {loading && <p>Loading dishes…</p>}
      {error && <p className="error-text">Couldn't load dishes right now: {error}</p>}
      {!loading && !error && meals.length === 0 && (
        <p className="empty-state">No dishes found for this category yet.</p>
      )}

      <div className="dish-grid">
        {meals.slice(0, 8).map((meal) => (
          <DishCard
            key={meal.idMeal}
            name={meal.strMeal}
            image={meal.strMealThumb}
            area="Chef's Selection"
          />
        ))}
      </div>
    </div>
  );
}
