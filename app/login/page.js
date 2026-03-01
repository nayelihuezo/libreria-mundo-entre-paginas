"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import users from "../../data/users.json";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = () => {
    const user = users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      router.push("/productos");
    } else {
      alert("Usuario o contraseña incorrectos");
    }
  };

  return (
    <div className="login-container">
      
      {/* LADO IZQUIERDO */}
      <div className="login-left">
        <h1>Librería Mundo entre Páginas</h1>
        <p>
          Explora mundos mágicos, aventuras épicas y las mejores historias juveniles en un solo lugar.
        </p>
      </div>

      {/* LADO DERECHO */}
      <div className="login-right">
        <h2>Iniciar sesión</h2>
        <p>Ingresa tus datos</p>

        <input
          placeholder="Usuario"
          onChange={e => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Contraseña"
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Ingresar</button>
      </div>

    </div>
  );
}