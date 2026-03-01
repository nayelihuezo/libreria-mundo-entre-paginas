"use client";
import { useContext } from "react";
import { CartContext } from "../../components/CartContext";
import { useRouter } from "next/navigation";

export default function Carrito() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const router = useRouter();

  const total = cart.reduce((sum, p) => sum + p.precio, 0);

  return (
    <div className="cart-bg">
      <h1 className="cart-title">Tu carrito</h1>

      {/* BOTON VOLVER */}
      <div className="cart-back">
        <button onClick={() => router.push("/productos")}>
          ← Regresar a la tienda
        </button>
      </div>

      <div className="cart-list">
        {cart.map((item, index) => (
          <div key={index} className="cart-item">
            <img src={item.imagen} alt={item.nombre} />

            <div className="cart-info">
              <h3>{item.nombre}</h3>
              <p>${item.precio}</p>
            </div>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      {cart.length > 0 && (
        <div className="cart-footer">
          <h2>Total: ${total.toFixed(2)}</h2>

          <div className="cart-actions">
            <button className="clear-btn" onClick={clearCart}>
              Vaciar carrito
            </button>

            <button
              className="buy-btn"
              onClick={() => router.push("/factura")}
            >
              Comprar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}