"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Registro() {

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleRegistro = () => {

    if (!username || !password) {
      alert("Completa todos los campos")
      return
    }

    const nuevoUsuario = { username, password }

    localStorage.setItem("usuario", JSON.stringify(nuevoUsuario))

    alert("Usuario registrado correctamente")

    router.push("/login")
  }

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#f4f6f9"
    }}>

      <div style={{
        backgroundColor: "white",
        padding: "40px",
        borderRadius: "12px",
        boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.1)",
        width: "350px",
        textAlign: "center"
      }}>

        <h2 style={{ marginBottom: "20px" }}>
          Crear Cuenta
        </h2>

        <input
          type="text"
          placeholder="Usuario"
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />

        <input
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "6px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={handleRegistro}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#0d47a1",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Registrarse
        </button>

        <p style={{ marginTop: "15px", fontSize: "14px" }}>
          ¿Ya tienes cuenta?
        </p>

        <button
          onClick={() => router.push("/login")}
          style={{
            background: "none",
            border: "none",
            color: "#0d47a1",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Iniciar sesión
        </button>

      </div>
    </div>
  )
}