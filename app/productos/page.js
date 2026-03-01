"use client";
import products from "../../data/products.json";
import { useContext, useState } from "react";
import { CartContext } from "../../components/CartContext";
import { useRouter } from "next/navigation";

export default function Productos() {
  const { addToCart, cart } = useContext(CartContext);
  const router = useRouter();

  const [mensaje, setMensaje] = useState("");

  const handleAdd = (libro) => {
    addToCart(libro);
    setMensaje("✔ Agregado al carrito");

    setTimeout(() => {
      setMensaje("");
    }, 1500);
  };

  return (
    <div className="store-container">

      {/* BARRA FIJA */}
      <div className="header-fixed">
        <div className="header-content">
          <h1>Librería Mundo entre Páginas</h1>

          <button
            className="cart-button"
            onClick={() => router.push("/carrito")}
          >
            🛒 Carrito ({cart.length})
          </button>
        </div>
      </div>

      {/* NOTIFICACION */}
      {mensaje && (
        <div className="toast">
          {mensaje}
        </div>
      )}

      {/* PRODUCTOS */}
      <div className="products-grid">
        {products.map(libro => (
          <div key={libro.id} className="product-card">
            <img src={libro.imagen} alt={libro.nombre} />
            <h3>{libro.nombre}</h3>
            <p className="desc">{libro.descripcion}</p>
            <p className="price">${libro.precio}</p>

            <button onClick={() => handleAdd(libro)}>
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}