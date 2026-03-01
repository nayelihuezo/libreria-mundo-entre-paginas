"use client";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/CartContext";
import { useRouter } from "next/navigation";

export default function Factura() {
  const { cart } = useContext(CartContext);
  const router = useRouter();

  const [fecha, setFecha] = useState("");
  const [numero, setNumero] = useState("");

  useEffect(() => {
    setFecha(new Date().toLocaleDateString());
    setNumero(Math.floor(100000 + Math.random() * 900000));
  }, []);

  const total = cart.reduce((sum, p) => sum + p.precio, 0);

  return (
    <div className="invoice-modern-bg">
      <div className="invoice-modern">

        <div className="invoice-top">
          <div>
            <h1>Librería Mundo entre Páginas</h1>
            <p>Factura de compra</p>
          </div>

          <div className="invoice-meta">
            <span>Factura #: {numero}</span>
            <span>Fecha: {fecha}</span>
          </div>
        </div>

        <div className="invoice-table">
          <div className="invoice-row head">
            <span>Producto</span>
            <span>Precio</span>
          </div>

          {cart.map((item, index) => (
            <div key={index} className="invoice-row">
              <span>{item.nombre}</span>
              <span>${item.precio.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="invoice-summary">
          <div className="line">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="line total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <div className="invoice-footer">
          <button onClick={() => router.push("/productos")}>
            Volver a la tienda
          </button>
        </div>

      </div>
    </div>
  );
}