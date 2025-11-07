import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext"; // 👈 Importa el contexto

function ProductGrid() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart(); // 👈 Usa la función del contexto

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/productos");
        const data = await response.json();
        setProductos(data);
      } catch (error) {
        console.error("Error al obtener productos:", error);
      } finally {
        setLoading(false);
      }
    };
    obtenerProductos();
  }, []);

  if (loading) {
    return <p className="text-center text-gray-600">Cargando productos...</p>;
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-6">
      {productos.map((prod) => (
        <div
          key={prod.id}
          className="bg-white dark:bg-gray-800 rounded-xl shadow p-4 flex flex-col items-center hover:shadow-lg transition"
        >
          <img
            src={prod.imagen || "https://via.placeholder.com/150"}
            alt={prod.nombre}
            className="w-32 h-32 object-cover mb-3 rounded"
          />
          <h3 className="text-lg font-semibold">{prod.nombre}</h3>
          <p className="text-gray-500 mb-2">${prod.precio}</p>
          <button
            onClick={() => addToCart(prod)} // 👈 Usa la función del contexto
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Agregar al carrito 🛒
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductGrid;
