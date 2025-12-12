import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteUsers, getUserById } from "../services/usersService";
import "../styles/moodle-theme.css";

export default function UserDeleteConfirmPage() {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  React.useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await getUserById(userId);
        setUser(userData);
      } catch (err) {
        setError("Error al cargar los datos del usuario");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  const handleConfirmDelete = async () => {
    try {
      await deleteUsers([userId]);
      navigate("/usuarios");
    } catch (err) {
      const serverMsg = err?.response?.data?.message || err?.message;
      setError(serverMsg || "Error al eliminar el usuario");
      console.error("delete user error", err);
    }
  };

  const handleCancel = () => {
    navigate("/usuarios");
  };

  if (loading) {
    return <div style={{ padding: "40px", textAlign: "center" }}>Cargando...</div>;
  }

  if (error) {
    return <div style={{ padding: "40px", color: "red" }}>{error}</div>;
  }

  const userName = user ? `${user.firstname} ${user.lastname}` : "Usuario desconocido";

  return (
    <div className="moodle-container" style={{ paddingTop: 8 }}>
      <h1 style={{ fontSize: "30px", fontWeight: "300", marginBottom: "30px", color: "#1d2125" }}>
        Eliminar usuario
      </h1>

      <div
        style={{
          maxWidth: "500px",
          margin: "0 auto",
          backgroundColor: "#fff",
          border: "1px solid rgba(0,0,0,.2)",
          borderRadius: "4.8px",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "32px 16px 16px 16px",
            borderBottom: "1px solid #e0e0e0",
            fontSize: "22.5px",
            fontWeight: "300",
            color: "#1d2125",
            height: "84px",
          }}
        >
          Confirmar
        </div>

        {/* Body */}
        <div style={{ padding: "16px", height: "115.5px" }}>
          <p style={{ fontSize: "15px", color: "#1d2125", lineHeight: "22.5px", fontWeight: "400", marginBottom: "0px" }}>
            ¿Está totalmente seguro que quiere borrar definitivamente al usuario '{userName}',
            incluyendo sus matriculaciones, actividades y resto de datos?
          </p>
        </div>

        {/* Footer / Actions */}
        <div
          style={{
            padding: "16px 16px 32px 16px",
            borderTop: "1px solid #e0e0e0",
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
            height: "94.6833px",
          }}
        >
          <button
            onClick={handleCancel}
            style={{
              width: "89.75px",
              height: "37.6833px",
              display: "inline-block",
              fontWeight: 400,
              color: "#1d2125",
              textAlign: "center",
              verticalAlign: "middle",
              userSelect: "none",
              backgroundColor: "#ced4da",
              border: "1px solid #ced4da",
              padding: "0.5rem 12px",
              fontSize: "14px",
              lineHeight: 1.5,
              borderRadius: "12px",
              transition: "color 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out",
              cursor: "pointer",
              boxSizing: "border-box",
              fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", \"Liberation Sans\", sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#b8c1ca";
              e.target.style.borderColor = "#b1bbc4";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "#ced4da";
              e.target.style.borderColor = "#ced4da";
            }}
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirmDelete}
            style={{
              width: "73.7167px",
              height: "37.6833px",
              display: "inline-block",
              fontWeight: 400,
              color: "#fff",
              textAlign: "center",
              verticalAlign: "middle",
              userSelect: "none",
              backgroundColor: "#39a900",
              border: "1px solid #39a900",
              padding: "0.5rem 12px",
              fontSize: "14px",
              lineHeight: 1.5,
              whiteSpace: "nowrap",
              borderRadius: "12px",
              transition: "color 0.15s ease-in-out, background-color 0.15s ease-in-out, border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out",
              cursor: "pointer",
              boxSizing: "border-box",
              fontFamily: "-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, \"Noto Sans\", \"Liberation Sans\", sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\"",
            }}
            onMouseEnter={(e) => {
              e.target.style.color = "#fff";
              e.target.style.backgroundColor = "#2c8300";
              e.target.style.borderColor = "#287600";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "#fff";
              e.target.style.backgroundColor = "#39a900";
              e.target.style.borderColor = "#39a900";
            }}
          >
            Borrar
          </button>
        </div>
      </div>
    </div>
  );
}
