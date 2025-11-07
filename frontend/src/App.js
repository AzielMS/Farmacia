import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ProductGrid from "./components/ProductGrid";
import Carrito from "./components/carrito";
import { CartProvider } from "./context/CartContext"; // 👈 Importa el contexto

// Páginas
function Home() {
  return (
    <div className="p-6 text-center text-gray-800 dark:text-gray-100">
      <h2 className="text-3xl font-bold mb-4">Bienvenido a Farmacia Salud+</h2>
      <p>Encuentra los mejores productos para tu salud.</p>
    </div>
  );
}

function Productos() {
  return (
    <div className="p-6">
      <SearchBar />
      <ProductGrid />
    </div>
  );
}

function Ofertas() {
  return (
    <div className="p-6 text-center text-gray-800 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-4">Ofertas especiales 💊</h2>
      <p>Consulta nuestras promociones de temporada.</p>
    </div>
  );
}

function Contacto() {
  return (
    <div className="p-6 text-center text-gray-800 dark:text-gray-100">
      <h2 className="text-2xl font-bold mb-4">Contáctanos 📞</h2>
      <p>Teléfono: (55) 1234-5678</p>
      <p>Email: contacto@farmaciasalud.com</p>
    </div>
  );
}

function App() {
  return (
    <CartProvider> {/* 👈 Aquí envolvemos todo */}
      <Router>
        <div className="bg-gray-50 dark:bg-gray-900 min-h-screen transition-all duration-300">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/ofertas" element={<Ofertas />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/carrito" element={<Carrito />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
