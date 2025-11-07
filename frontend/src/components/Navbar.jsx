import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { SunIcon, MoonIcon, ShoppingCartIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const location = useLocation();

  // Cambia el tema en el documento y guarda en localStorage
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Clases dinámicas para el enlace activo
  const linkClass = (path) =>
    `hover:text-gray-200 ${
      location.pathname === path ? "underline font-semibold" : ""
    }`;

  return (
    <nav className="bg-green-600 text-white shadow-md dark:bg-green-800 transition-all">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Farmacia Salud+</h1>

        <ul className="flex space-x-6 items-center">
          <li><Link to="/" className={linkClass("/")}>Inicio</Link></li>
          <li><Link to="/productos" className={linkClass("/productos")}>Productos</Link></li>
          <li><Link to="/ofertas" className={linkClass("/ofertas")}>Ofertas</Link></li>
          <li><Link to="/contacto" className={linkClass("/contacto")}>Contacto</Link></li>

          {/* 🛒 Botón del carrito */}
          <li>
            <Link
              to="/carrito"
              className="flex items-center gap-1 bg-white/20 px-3 py-1 rounded-lg hover:bg-white/30 transition-all"
              title="Ver carrito"
            >
              <ShoppingCartIcon className="h-5 w-5 text-white" />
              <span>Carrito</span>
            </Link>
          </li>

          {/* ☀️/🌙 Botón del tema */}
          <li>
            <button
              onClick={toggleTheme}
              className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-all"
              title="Cambiar tema"
            >
              {theme === "dark" ? (
                <SunIcon className="h-5 w-5 text-yellow-300" />
              ) : (
                <MoonIcon className="h-5 w-5 text-gray-100" />
              )}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
