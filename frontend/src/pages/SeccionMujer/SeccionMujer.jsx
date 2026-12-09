import "./SeccionMujer.css";
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { useLocation, useNavigate } from "react-router-dom";

function SeccionMujer() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [favoritos, setFavoritos] = useState(new Set());
  const [procesandoFavoritos, setProcesandoFavoritos] = useState(new Set());

  const navigate = useNavigate();
  const location = useLocation();

  // =========================
  // FILTRO URL
  // =========================
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setFilter(params.get("filter") || "");
  }, [location.search]);

  // =========================
  // FILTRO POR TIPO DE PRODUCTO
  // =========================
  const [tipoSeleccionado, setTipoSeleccionado] = useState("todos");

  // Obtener primera palabra del nombre
  const obtenerTipo = (nombre) => {
    return nombre
      .trim()
      .split(/\s+/)[0]
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  };

  // =========================
  // CARGAR PRODUCTOS BACKEND
  // =========================
  useEffect(() => {
    const fetchProductos = async () => {
      try {
        setCargando(true);

        const res = await api.get("/productos");

        const mujer = res.data.filter(
          (p) => p.categoriaNombre === "Mujer"
        );

        setProductos(mujer);
      } catch (error) {
        console.log("Error cargando productos:", error);
        setProductos([]);
      } finally {
        setCargando(false);
      }
    };

    fetchProductos();
  }, []);

  // =========================
  // CARGAR FAVORITOS DEL USUARIO
  // =========================
  useEffect(() => {
    const cargarFavoritos = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setFavoritos(new Set());
        return;
      }

      try {
        const res = await api.get("/favoritos", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const idsFavoritos = Array.isArray(res.data)
          ? res.data.map((favorito) => Number(favorito.productoId))
          : [];

        setFavoritos(new Set(idsFavoritos));
      } catch (error) {
        console.error("Error cargando favoritos:", error);
      }
    };

    cargarFavoritos();
  }, []);

  // =========================
  // AÑADIR / QUITAR FAVORITO
  // =========================
  const handleToggleFavorito = async (e, productoId) => {
    e.stopPropagation();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    productoId = Number(productoId);

    // Evitar varios clics mientras se procesa la petición
    if (procesandoFavoritos.has(productoId)) {
      return;
    }

    setProcesandoFavoritos((prev) => new Set(prev).add(productoId));

    const yaEsFavorito = favoritos.has(productoId);

    try {
      if (yaEsFavorito) {
        // Quitar de favoritos
        await api.delete(`/favoritos/${productoId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        setFavoritos((prev) => {
          const nuevosFavoritos = new Set(prev);
          nuevosFavoritos.delete(productoId);
          return nuevosFavoritos;
        });
      } else {
        // Añadir a favoritos
        await api.post(
          `/favoritos/${productoId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setFavoritos((prev) => new Set(prev).add(productoId));
      }
    } catch (error) {
      console.error("Error al modificar favoritos:", error);

      if (error.response?.status === 401) {
        navigate("/login");
      } else {
        console.error("No se pudo actualizar el favorito.");
      }
    } finally {
      setProcesandoFavoritos((prev) => {
        const nuevosProcesando = new Set(prev);
        nuevosProcesando.delete(productoId);
        return nuevosProcesando;
      });
    }
  };

  // =========================
  // GENERAR ETIQUETAS AUTOMÁTICAS
  // =========================
  const tiposDisponibles = [
    ...new Map(
      productos.map((p) => [
        obtenerTipo(p.nombre),
        p.nombre.trim().split(/\s+/)[0]
      ])
    ).entries()
  ].sort((a, b) => a[1].localeCompare(b[1], "es"));

  // =========================
  // FILTRO EN TIEMPO REAL
  // =========================
  const productosFiltrados = productos.filter((p) => {
    const coincideNombre = p.nombre
      .toLowerCase()
      .includes(filter.toLowerCase());

    const coincideTipo =
      tipoSeleccionado === "todos" ||
      obtenerTipo(p.nombre) === tipoSeleccionado;

    return coincideNombre && coincideTipo;
  });

  // =========================
  // MOSTRAR LOADING
  // =========================
  if (cargando) {
    return (
      <div className="seccion-mujer">
        <div className="titulo">
          <p>MUJER</p>
        </div>

        <div className="loading-container">
          <p>Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="seccion-mujer">
      <div className="titulo">
        <p>MUJER</p>
      </div>

      {/* =========================
          ETIQUETAS DE PRODUCTOS
      ========================= */}
      <div className="filtros-tipo">
        <button
          className={`filtro-etiqueta ${
            tipoSeleccionado === "todos" ? "activo" : ""
          }`}
          onClick={() => setTipoSeleccionado("todos")}
        >
          Todos
        </button>

        {tiposDisponibles.map(([tipo, etiqueta]) => (
          <button
            key={tipo}
            className={`filtro-etiqueta ${
              tipoSeleccionado === tipo ? "activo" : ""
            }`}
            onClick={() => setTipoSeleccionado(tipo)}
          >
            {etiqueta.charAt(0).toUpperCase() + etiqueta.slice(1)}
          </button>
        ))}
      </div>

      {/* =========================
          PRODUCTOS
      ========================= */}
      <div className="chaquetas-container">
        {productosFiltrados.length === 0 ? (
          <p className="no-productos">
            No hay productos disponibles
          </p>
        ) : (
          productosFiltrados.map((item) => {
            const productoId = Number(item.id);
            const esFavorito = favoritos.has(productoId);

            return (
              <div
                className="chaqueta"
                key={item.id}
                onClick={() => navigate(`/producto/${item.id}`)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={item.imagen_url}
                  alt={item.nombre}
                  className="chaqueta-img"
                />

                <div className="chaqueta-info">
                  {/* NOMBRE DEL PRODUCTO */}
                  <p className="chaqueta-name">
                    {item.nombre}
                  </p>

                  {/* PRECIO Y CORAZÓN */}
                  <div className="chaqueta-price-container">
                    <p className="chaqueta-price">
                      {item.precio}€
                    </p>

                    <span
                      className={`heart-icon ${
                        esFavorito ? "favorito-activo" : ""
                      }`}
                      onClick={(e) =>
                        handleToggleFavorito(e, productoId)
                      }
                      style={{
                        opacity: procesandoFavoritos.has(productoId)
                          ? 0.5
                          : 1
                      }}
                      title={
                        esFavorito
                          ? "Quitar de favoritos"
                          : "Añadir a favoritos"
                      }
                    >
                      ♥
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default SeccionMujer;
