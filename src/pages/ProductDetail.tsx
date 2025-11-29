import { useParams, useLocation, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { productosService } from "../services/ecommerce/productos.services";
import type { Producto } from "../services/ecommerce/productos.services";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const productoState = (location.state as { producto?: Producto })?.producto;

  const [producto, setProducto] = useState<Producto | null>(productoState ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!producto && id) {
      setLoading(true);
      productosService
        .obtenerProductoPorId(Number(id))
        .then((data) => setProducto(data))
        .catch((err) => setError("No se pudo cargar el producto"))
        .finally(() => setLoading(false));
    }
  }, [id, producto]);

  return (
    <main className="container py-4">
      <Link to="/" className="btn btn-link">← Volver</Link>
      <h1>Detalle del producto</h1>

      {loading && <p>Cargando producto...</p>}
      {error && <p className="text-danger">{error}</p>}

      {producto ? (
        <div className="card p-3">
          {producto.imagen && (
            <img src={producto.imagen} alt={producto.nombre} style={{ maxWidth: "300px" }} />
          )}
          <h2>{producto.nombre}</h2>
          <p>{producto.descripcion}</p>
          <p><strong>Categoría:</strong> {producto.categoria}</p>
          <p><strong>Precio:</strong> ${producto.precio.toFixed(2)}</p>
          <p><strong>Stock:</strong> {producto.stock}</p>
        </div>
      ) : (
        !loading && !error && <p>No se encontró información para el producto con ID {id}.</p>
      )}
    </main>
  );
}


