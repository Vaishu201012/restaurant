import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import MenuLayout from './pages/Menu/MenuLayout';
import MenuHome from './pages/Menu/MenuHome';
import MenuCategory from './pages/Menu/MenuCategory';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Nested Routing */}
          <Route path="/menu" element={<MenuLayout />}>
            <Route index element={<MenuHome />} />
            <Route path=":category" element={<MenuCategory />} />
          </Route>

          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
