
import "./Admin.css";
import userIcon from "../../assets/images/UserElipse.svg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import arrow from "../../assets/images/arrow-left-circle.svg";

function MenuDatosAdmin() {

  const navigate = useNavigate();

  // =========================
  // MODOS USUARIO
  // =========================
  const [modoUsuario, setModoUsuario] = useState(null);

  const [showBuscarUsuario, setShowBuscarUsuario] = useState(false);
  const [searchUsername, setSearchUsername] = useState("");

  const [usuario, setUsuario] = useState({
    nombre: "",
    apellido: "",
    email: "",
    username: "",
    roles: ""
  });

  const [direccion, setDireccion] = useState(null);

  // =========================
  // PRODUCTO
  // =========================
  const [showProducto, setShowProducto] = useState(false);
  const [imagenFile, setImagenFile] = useState(null);

  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    color: "",
    categoriaId: ""
  });

  // =========================
  // BUSCAR / MODIFICAR PRODUCTO
  // =========================
  const [showBuscarProducto, setShowBuscarProducto] = useState(false);
  const [showModificarProducto, setShowModificarProducto] = useState(false);

  const [searchProducto, setSearchProducto] = useState("");
  const [productoEncontrado, setProductoEncontrado] = useState(null);
  const [productoEditando, setProductoEditando] = useState(null);

  // =========================
  // DESCATALOGAR PRODUCTO
  // =========================
  const [showDescatalogarProducto, setShowDescatalogarProducto] = useState(false);
  const [searchDescatalogar, setSearchDescatalogar] = useState("");
  const [productoDescatalogar, setProductoDescatalogar] = useState(null);

  // =========================
  // REACTIVAR PRODUCTO
  // =========================
  const [showReactivarProducto, setShowReactivarProducto] = useState(false);
  const [searchReactivar, setSearchReactivar] = useState("");
  const [productoReactivar, setProductoReactivar] = useState(null);
  const [cargandoReactivar, setCargandoReactivar] = useState(false);

  // =========================
  // ELIMINAR PRODUCTO DEFINITIVAMENTE
  // =========================
  const [showEliminarDefinitivo, setShowEliminarDefinitivo] = useState(false);
  const [searchEliminarDefinitivo, setSearchEliminarDefinitivo] = useState("");
  const [productoEliminarDefinitivo, setProductoEliminarDefinitivo] = useState(null);
  const [cargandoEliminarDefinitivo, setCargandoEliminarDefinitivo] = useState(false);
  const [showConfirmarEliminar, setShowConfirmarEliminar] = useState(false);

  const [showGestionStock, setShowGestionStock] = useState(false);
  const [searchStockProducto, setSearchStockProducto] = useState("");
  const [productoStock, setProductoStock] = useState(null);
  const [tallasStock, setTallasStock] = useState([]);

  const [comprasUsuario, setComprasUsuario] = useState([]);
  const [showComprasUsuario, setShowComprasUsuario] = useState(false);
  const [cargandoCompras, setCargandoCompras] = useState(false);

  // =========================
  // FAVORITOS
  // =========================
  const [showFavoritos, setShowFavoritos] = useState(false);
  const [favoritos, setFavoritos] = useState([]);
  const [cargandoFavoritos, setCargandoFavoritos] = useState(false);
  const [searchUsernameFavoritos, setSearchUsernameFavoritos] = useState("");

  // =========================
  // SISTEMA DE NOTIFICACIONES
  // =========================
  const [mensaje, setMensaje] = useState(null);
  const [tipoMensaje, setTipoMensaje] = useState(null);

  const mostrarMensaje = (texto, tipo = "info") => {
    setMensaje(texto);
    setTipoMensaje(tipo);

    setTimeout(() => {
      setMensaje(null);
      setTipoMensaje(null);
    }, 4000);
  };

  const resetVistas = () => {

    // USUARIOS
    setShowBuscarUsuario(false);
    setModoUsuario(null);
    setDireccion(null);

    // PRODUCTOS
    setShowProducto(false);
    setShowBuscarProducto(false);
    setShowModificarProducto(false);

    // DESCATALOGAR
    setShowDescatalogarProducto(false);
    setProductoDescatalogar(null);
    setSearchDescatalogar("");

    // REACTIVAR
    setShowReactivarProducto(false);
    setProductoReactivar(null);
    setSearchReactivar("");

    // ELIMINAR DEFINITIVAMENTE
    setShowEliminarDefinitivo(false);
    setProductoEliminarDefinitivo(null);
    setSearchEliminarDefinitivo("");
    setShowConfirmarEliminar(false);

    // STOCK
    setShowGestionStock(false);
    setProductoStock(null);
    setTallasStock([]);
    setSearchStockProducto("");

    // COMPRAS
    setShowComprasUsuario(false);
    setComprasUsuario([]);
    setSearchUsername("");

    // FAVORITOS
    setShowFavoritos(false);
    setFavoritos([]);
    setSearchUsernameFavoritos("");

    // LIMPIAR BÚSQUEDAS DE PRODUCTOS
    setProductoEncontrado(null);
    setProductoEditando(null);
    setSearchProducto("");
  };

  // =========================
  // CHANGE PRODUCTO
  // =========================
  const handleProductoChange = (e) => {
    setProducto({
      ...producto,
      [e.target.name]: e.target.value
    });
  };

  // =========================
  // CHANGE USUARIO
  // =========================
  const handleChange = (e) => {
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    });
  };

  // =========================
  // ABRIR CREAR PRODUCTO
  // =========================
  const handleOpenProducto = () => {
    setShowProducto(true);
    setShowBuscarProducto(false);
    setShowBuscarUsuario(false);
    setModoUsuario(null);
  };

  // =========================
  // ABRIR BUSCAR PRODUCTO
  // =========================
  const handleOpenBuscarProducto = () => {
    setShowBuscarProducto(true);
    setShowProducto(false);
    setShowBuscarUsuario(false);
    setProductoEncontrado(null);
    setSearchProducto("");
  };

  // =========================
  // BUSCAR PRODUCTO
  // =========================
  const handleBuscarProducto = async () => {
    try {
      const res = await api.get("/productos");

      const producto = res.data.find(
        (p) => p.nombre.toLowerCase() === searchProducto.toLowerCase()
      );

      if (!producto) {
        mostrarMensaje("Producto no encontrado", "error");
        return;
      }

      setProductoEncontrado(producto);

      if (showModificarProducto) {
        setProductoEditando(producto);
        setShowBuscarProducto(false);
      }
    } catch (error) {
      console.error("Error buscando producto:", error);
      mostrarMensaje("Error buscando producto", "error");
    }
  };

  // =========================
  // BUSCAR PRODUCTO PARA DESCATALOGAR
  // =========================
  const handleBuscarProductoDescatalogar = async () => {
    try {
      if (!searchDescatalogar.trim()) {
        mostrarMensaje("Introduce el nombre del producto", "error");
        return;
      }

      const res = await api.get("/productos");

      const encontrado = res.data.find(
        (p) =>
          p.nombre.toLowerCase() === searchDescatalogar.trim().toLowerCase()
      );

      if (!encontrado) {
        setProductoDescatalogar(null);
        mostrarMensaje("Producto no encontrado", "error");
        return;
      }

      if (encontrado.activo === false) {
        setProductoDescatalogar(null);
        mostrarMensaje("Este producto ya está descatalogado", "info");
        return;
      }

      setProductoDescatalogar(encontrado);

    } catch (error) {
      console.error("Error buscando producto para descatalogar:", error);
      mostrarMensaje("Error buscando producto", "error");
    }
  };

  // =========================
  // DESCATALOGAR PRODUCTO
  // =========================
  const handleDescatalogarProducto = async () => {
    if (!productoDescatalogar) return;

    try {
      await api.delete(`/productoDelete/${productoDescatalogar.id}`);

      mostrarMensaje("Producto descatalogado correctamente", "success");

      setProductoDescatalogar(null);
      setSearchDescatalogar("");

    } catch (error) {
      console.error("Error al descatalogar producto:", error);

      if (error.response?.status === 404) {
        mostrarMensaje("Producto no encontrado", "error");
      } else {
        mostrarMensaje("Error al descatalogar el producto", "error");
      }
    }
  };

  // =========================
  // BUSCAR PRODUCTO PARA REACTIVAR
  // =========================
  const handleBuscarProductoReactivar = async () => {
    try {
      if (!searchReactivar.trim()) {
        mostrarMensaje("Introduce el nombre del producto", "error");
        return;
      }

      setCargandoReactivar(true);
      setProductoReactivar(null);

      const token = localStorage.getItem("token");

      const res = await api.get("/productos/todos", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const encontrado = res.data.find(
        (p) =>
          p.nombre?.toLowerCase() === searchReactivar.trim().toLowerCase()
      );

      if (!encontrado) {
        mostrarMensaje("Producto no encontrado", "error");
        return;
      }

      if (encontrado.activo !== false) {
        mostrarMensaje("Este producto ya está activo", "info");
        return;
      }

      setProductoReactivar(encontrado);

    } catch (error) {
      console.error("Error buscando producto para reactivar:", error);

      if (error.response?.status === 403) {
        mostrarMensaje("No tienes permisos para realizar esta operación", "error");
      } else if (error.response?.status === 401) {
        mostrarMensaje("Tu sesión ha caducado", "error");
      } else {
        mostrarMensaje("Error al buscar el producto", "error");
      }
    } finally {
      setCargandoReactivar(false);
    }
  };

  // =========================
  // REACTIVAR PRODUCTO
  // =========================
  const handleReactivarProducto = async () => {
    if (!productoReactivar) return;

    try {
      setCargandoReactivar(true);

      await api.put(
        `/productoRestaurar/${productoReactivar.id}`,
        {}
      );

      mostrarMensaje(
        `El producto "${productoReactivar.nombre}" vuelve a estar en el catálogo`,
        "success"
      );

      setProductoReactivar(null);
      setSearchReactivar("");

    } catch (error) {
      console.error("Error al reactivar producto:", error);

      if (error.response?.status === 403) {
        mostrarMensaje("No tienes permisos para realizar esta operación", "error");
      } else if (error.response?.status === 404) {
        mostrarMensaje("Producto no encontrado", "error");
      } else {
        mostrarMensaje(
          error.response?.data?.message ||
          "No se ha podido reactivar el producto",
          "error"
        );
      }

    } finally {
      setCargandoReactivar(false);
    }
  };

  // =========================
  // BUSCAR PRODUCTO PARA ELIMINAR DEFINITIVAMENTE
  // =========================
  const handleBuscarEliminarDefinitivo = async () => {
    try {
      if (!searchEliminarDefinitivo.trim()) {
        mostrarMensaje("Introduce el nombre del producto", "error");
        return;
      }

      setCargandoEliminarDefinitivo(true);
      setProductoEliminarDefinitivo(null);

      const token = localStorage.getItem("token");

      const res = await api.get("/productos/todos", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const encontrado = res.data.find(
        (p) =>
          p.nombre?.toLowerCase() ===
          searchEliminarDefinitivo.trim().toLowerCase()
      );

      if (!encontrado) {
        mostrarMensaje("Producto no encontrado", "error");
        return;
      }

      setProductoEliminarDefinitivo(encontrado);

    } catch (error) {
      console.error("Error buscando producto:", error);

      if (error.response?.status === 403) {
        mostrarMensaje("No tienes permisos para realizar esta operación", "error");
      } else if (error.response?.status === 401) {
        mostrarMensaje("Tu sesión ha caducado", "error");
      } else {
        mostrarMensaje("Error al buscar el producto", "error");
      }
    } finally {
      setCargandoEliminarDefinitivo(false);
    }
  };

  // =========================
  // ELIMINAR PRODUCTO DEFINITIVAMENTE
  // =========================
  const handleEliminarDefinitivo = async () => {
    if (!productoEliminarDefinitivo) return;

    const nombre = productoEliminarDefinitivo.nombre;

    try {
      setCargandoEliminarDefinitivo(true);

      const token = localStorage.getItem("token");

      await api.delete(
        `/productoDeleteDefinitivo/${productoEliminarDefinitivo.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      mostrarMensaje(
        `El producto "${nombre}" se ha eliminado definitivamente`,
        "success"
      );

      setProductoEliminarDefinitivo(null);
      setSearchEliminarDefinitivo("");
      setShowConfirmarEliminar(false);

    } catch (error) {
      console.error("Error al eliminar definitivamente:", error);

      if (error.response?.status === 403) {
        mostrarMensaje("No tienes permisos para eliminar este producto", "error");
      } else if (error.response?.status === 404) {
        mostrarMensaje("El producto no existe", "error");
      } else if (error.response?.status === 401) {
        mostrarMensaje("Tu sesión ha caducado", "error");
      } else {
        mostrarMensaje(
          error.response?.data?.message ||
          "No se pudo eliminar definitivamente el producto",
          "error"
        );
      }
    } finally {
      setCargandoEliminarDefinitivo(false);
    }
  };

  // =========================
  // CREAR PRODUCTO
  // =========================
  const handleCrearProducto = async () => {
    try {
      const token = localStorage.getItem("token");
      let imageUrl = "";

      if (imagenFile) {
        const formData = new FormData();
        formData.append("file", imagenFile);

        const resImg = await api.post("/files/upload", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data"
          }
        });

        imageUrl = resImg.data;
      }

      await api.post("/productoRegister", {
        ...producto,
        imagen_url: imageUrl
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      mostrarMensaje("Producto creado correctamente", "success");
      setShowProducto(false);

      setProducto({
        nombre: "",
        descripcion: "",
        precio: "",
        color: "",
        categoriaId: ""
      });

      setImagenFile(null);

    } catch (err) {
      console.error("Error al crear producto:", err);
      mostrarMensaje("Error al crear producto", "error");
    }
  };

  // =========================
  // ABRIR MODIFICAR PRODUCTO
  // =========================
  const handleOpenModificarProducto = () => {
    setShowModificarProducto(true);
    setShowBuscarProducto(true);
    setShowProducto(false);
    setShowBuscarUsuario(false);
    setSearchProducto("");
    setProductoEncontrado(null);
    setProductoEditando(null);
  };

  // =========================
  // USUARIOS
  // =========================
  const handleOpenBuscarUsuario = () => {
    setShowBuscarUsuario(true);
    setModoUsuario("preVer");
    setSearchUsername("");
    setDireccion(null);
    setShowProducto(false);
    setShowBuscarProducto(false);
  };

  const handleEditarUsuario = () => {
    setShowBuscarUsuario(true);
    setModoUsuario("preEditar");
    setSearchUsername("");
    setDireccion(null);
    setShowProducto(false);
    setShowBuscarProducto(false);
  };

  const handleOpenEliminarUsuario = () => {
    setShowBuscarUsuario(true);
    setModoUsuario("eliminar");
    setDireccion(null);
  };

  // =========================
  // BUSCAR USUARIO
  // =========================
  const handleBuscarUsuario = async () => {
    try {
      if (!searchUsername.trim()) {
        mostrarMensaje("Introduce un username", "error");
        return;
      }

      const trimmedUsername = searchUsername.trim();
      const token = localStorage.getItem("token");

      if (!token) {
        mostrarMensaje("No estás autenticado. Inicia sesión.", "error");
        return;
      }

      if (modoUsuario === "eliminar") {
        try {
          await api.delete(`/usuarioDelete/${trimmedUsername}`, {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json"
            }
          });

          mostrarMensaje(
            `Usuario ${trimmedUsername} eliminado correctamente`,
            "success"
          );

          setShowBuscarUsuario(false);
          setModoUsuario(null);
          setSearchUsername("");

        } catch (error) {
          console.error("Error al eliminar usuario:", error);

          if (error.response) {
            if (error.response.status === 404) {
              mostrarMensaje("Usuario no encontrado", "error");
            } else if (error.response.status === 403) {
              mostrarMensaje("No tienes permisos para eliminar este usuario", "error");
            } else if (error.response.status === 401) {
              mostrarMensaje("Sesión expirada. Inicia sesión nuevamente.", "error");
            } else {
              mostrarMensaje(
                `Error ${error.response.status}: No se pudo eliminar el usuario`,
                "error"
              );
            }
          } else if (error.request) {
            mostrarMensaje("Error de conexión. Verifica tu red.", "error");
          } else {
            mostrarMensaje("Error al eliminar el usuario", "error");
          }
        }
        return;
      }

      const res = await api.get(`/miPerfil?username=${trimmedUsername}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setUsuario(res.data);
      setShowBuscarUsuario(false);

      if (modoUsuario === "preEditar") {
        setModoUsuario("editar");
        return;
      }

      setModoUsuario("ver");

      try {
        const direccionRes = await api.get(
          `/miDireccion?username=${trimmedUsername}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setDireccion(direccionRes.data);
      } catch (err) {
        setDireccion(null);
      }

    } catch (error) {
      console.error("Error al buscar usuario:", error);

      if (error.response?.status === 404) {
        mostrarMensaje("Usuario no encontrado", "error");
      } else {
        mostrarMensaje("Error al buscar usuario", "error");
      }
    }
  };

  const handleSubmitUsuario = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.put("/usuarioUpdate", usuario, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      mostrarMensaje("Usuario actualizado correctamente", "success");
      setModoUsuario(null);

    } catch (error) {
      console.error("Error al actualizar usuario:", error);
      mostrarMensaje("Error al actualizar usuario", "error");
    }
  };

  // =========================
  // GESTIONAR STOCK
  // =========================
  const buscarProductoStock = async () => {
    try {
      const res = await api.get("/productos");

      const prod = res.data.find(
        p => p.nombre.toLowerCase() === searchStockProducto.toLowerCase()
      );

      if (!prod) {
        mostrarMensaje("Producto no encontrado", "error");
        return;
      }

      setProductoStock(prod);

      const tallasRes = await api.get(`/tallas/producto/${prod.id}`);

      setTallasStock(
        Array.isArray(tallasRes.data) ? tallasRes.data : []
      );

    } catch (err) {
      console.error("Error al buscar producto:", err);
      mostrarMensaje("Error al buscar producto", "error");
    }
  };

  const cambiarStock = async (tallaId, cantidad) => {
    const talla = tallasStock.find(t => t.id === tallaId);
    const nuevoStock = Number(talla.stock) + cantidad;

    if (nuevoStock < 0) return;

    await api.put(`/tallaUpdate/${tallaId}?stock=${nuevoStock}`);

    const res = await api.get(`/tallas/producto/${productoStock.id}`);

    setTallasStock(
      Array.isArray(res.data) ? res.data : []
    );
  };

  const establecerStock = async (tallaId, cantidad) => {
    if (cantidad.trim() === "") return;

    const nuevoStock = Number(cantidad);

    if (!Number.isInteger(nuevoStock) || nuevoStock < 0) return;

    try {
      await api.put(`/tallaUpdate/${tallaId}?stock=${nuevoStock}`);

      const res = await api.get(`/tallas/producto/${productoStock.id}`);

      setTallasStock(
        Array.isArray(res.data) ? res.data : []
      );

    } catch (err) {
      console.error("Error al actualizar stock:", err);
      mostrarMensaje("Error al actualizar el stock", "error");
    }
  };

  // =========================
  // BUSCAR COMPRAS DEL USUARIO
  // =========================
  const buscarComprasUsuario = async () => {
    try {
      if (!searchUsername.trim()) {
        mostrarMensaje("Introduce un username", "error");
        return;
      }

      setCargandoCompras(true);

      const token = localStorage.getItem("token");

      const res = await api.get(
        `/detalleCompra/misDetalles?username=${encodeURIComponent(searchUsername.trim())}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (Array.isArray(res.data)) {
        setComprasUsuario(res.data);

        if (res.data.length === 0) {
          mostrarMensaje("Este usuario no tiene compras registradas", "info");
        }
      } else {
        setComprasUsuario([]);
        mostrarMensaje("Formato de datos incorrecto", "error");
      }

    } catch (error) {
      console.error("Error al buscar compras:", error);
      mostrarMensaje("Error al buscar compras del usuario", "error");
      setComprasUsuario([]);

    } finally {
      setCargandoCompras(false);
    }
  };

  const agruparComprasPorId = (detalles) => {
    const comprasMap = new Map();

    detalles.forEach(detalle => {
      const compraId = detalle.compraId;

      if (!comprasMap.has(compraId)) {
        comprasMap.set(compraId, {
          id: compraId,
          fecha: detalle.fechaCompra,
          estado: detalle.estadoCompra,
          total: detalle.totalCompra,
          detalles: []
        });
      }

      comprasMap.get(compraId).detalles.push(detalle);
    });

    return Array.from(comprasMap.values());
  };

  // =========================
  // VER FAVORITOS DE UN USUARIO (ADMIN)
  // =========================
  const handleVerFavoritos = async () => {
    try {
      if (!searchUsernameFavoritos.trim()) {
        mostrarMensaje("Introduce el username del usuario", "error");
        return;
      }

      setCargandoFavoritos(true);
      setFavoritos([]);

      const token = localStorage.getItem("token");

      if (!token) {
        mostrarMensaje("No estás autenticado. Inicia sesión.", "error");
        return;
      }

      const username = encodeURIComponent(
        searchUsernameFavoritos.trim()
      );

      const res = await api.get(`/favoritos/admin/${username}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      console.log("FAVORITOS RECIBIDOS:", res.data);

      setFavoritos(
        Array.isArray(res.data) ? res.data : []
      );

      if (Array.isArray(res.data) && res.data.length === 0) {
        mostrarMensaje("Este usuario no tiene favoritos", "info");
      }

    } catch (error) {
      console.error("Error al obtener favoritos:", error);

      if (error.response?.status === 403) {
        mostrarMensaje(
          "No tienes permisos para consultar estos favoritos",
          "error"
        );
      } else if (error.response?.status === 401) {
        mostrarMensaje("Tu sesión ha caducado", "error");
      } else if (error.response?.status === 404) {
        mostrarMensaje("Usuario no encontrado", "error");
      } else {
        mostrarMensaje("Error al cargar los favoritos", "error");
      }

      setFavoritos([]);

    } finally {
      setCargandoFavoritos(false);
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLogged");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <div className="adminPage">

      {/* ========================= */}
      {/* SISTEMA DE NOTIFICACIONES */}
      {/* ========================= */}
      {mensaje && (
        <div className={`mensaje-notificacion ${tipoMensaje}`}>
          {mensaje}
        </div>
      )}

      <div className="adminHeaderCenter">
        <img src={userIcon} alt="Admin" className="adminAvatar" />
      </div>

      <div className="opciones">

        <p onClick={() => {
          resetVistas();
          handleOpenBuscarUsuario();
        }}>
          Ver usuario
        </p>

        <p onClick={() => {
          resetVistas();
          handleEditarUsuario();
        }}>
          Modificar usuario
        </p>

        <p onClick={() => {
          resetVistas();
          handleOpenEliminarUsuario();
        }}>
          Eliminar usuario
        </p>

        <p onClick={() => {
          resetVistas();
          handleOpenProducto();
        }}>
          Añadir producto
        </p>

        <p onClick={() => {
          resetVistas();
          handleOpenBuscarProducto();
        }}>
          Buscar producto
        </p>

        <p onClick={() => {
          resetVistas();
          handleOpenModificarProducto();
        }}>
          Modificar producto
        </p>

        {/* DESCATALOGAR PRODUCTO */}
        <p onClick={() => {
          resetVistas();
          setShowDescatalogarProducto(true);
          setProductoDescatalogar(null);
          setSearchDescatalogar("");
        }}>
          Descatalogar producto
        </p>

        {/* REACTIVAR PRODUCTO */}
        <p onClick={() => {
          resetVistas();
          setShowReactivarProducto(true);
          setProductoReactivar(null);
          setSearchReactivar("");
        }}>
          Volver a poner producto en catálogo
        </p>

        {/* ELIMINAR DEFINITIVAMENTE */}
        <p onClick={() => {
          resetVistas();
          setShowEliminarDefinitivo(true);
          setProductoEliminarDefinitivo(null);
          setSearchEliminarDefinitivo("");
        }}>
          Eliminar producto definitivamente
        </p>

        <p onClick={() => {
          resetVistas();
          setShowGestionStock(true);
        }}>
          Gestionar stock tallas
        </p>

        <p onClick={() => {
          resetVistas();
          setShowComprasUsuario(true);
          setComprasUsuario([]);
          setSearchUsername("");
        }}>
          Ver compras usuario
        </p>

        {/* VER FAVORITOS DE USUARIO */}
        <p onClick={() => {
          resetVistas();
          setSearchUsernameFavoritos("");
          setFavoritos([]);
          setShowFavoritos(true);
        }}>
          Ver favoritos de usuario
        </p>

        <p className="logout" onClick={handleLogout}>
          Cerrar sesión
        </p>

      </div>

      {/* ========================= */}
      {/* DESCATALOGAR PRODUCTO */}
      {/* ========================= */}
      {showDescatalogarProducto && (
        <div className="form-card">
          <h3>Descatalogar producto</h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>NOMBRE DEL PRODUCTO</label>

              <input
                type="text"
                placeholder="Introduce el nombre del producto"
                value={searchDescatalogar}
                onChange={(e) => {
                  setSearchDescatalogar(e.target.value);
                  setProductoDescatalogar(null);
                }}
              />
            </div>

            <button onClick={handleBuscarProductoDescatalogar}>
              Buscar producto
            </button>

            {productoDescatalogar && (
              <div className="producto-encontrado">

                <h4>{productoDescatalogar.nombre}</h4>

                <p>
                  <strong>Descripción:</strong>{" "}
                  {productoDescatalogar.descripcion}
                </p>

                <p>
                  <strong>Precio:</strong> {productoDescatalogar.precio} €
                </p>

                <p>
                  <strong>Color:</strong> {productoDescatalogar.color}
                </p>

                <p>
                  ¿Estás seguro de que quieres descatalogar este producto?
                </p>

                <div className="button-group">

                  <button
                    type="button"
                    className="secondary"
                    onClick={() => setProductoDescatalogar(null)}
                  >
                    Cancelar
                  </button>

                  <button
                    type="button"
                    onClick={handleDescatalogarProducto}
                  >
                    Confirmar descatalogación
                  </button>

                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* REACTIVAR PRODUCTO */}
      {/* ========================= */}
      {showReactivarProducto && (
        <div className="form-card">

          <h3>Volver a poner producto en catálogo</h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>NOMBRE DEL PRODUCTO</label>

              <input
                type="text"
                placeholder="Introduce el nombre del producto"
                value={searchReactivar}
                onChange={(e) => {
                  setSearchReactivar(e.target.value);
                  setProductoReactivar(null);
                }}
              />
            </div>

            <button
              type="button"
              onClick={handleBuscarProductoReactivar}
              disabled={cargandoReactivar}
            >
              {cargandoReactivar ? "Buscando..." : "Buscar producto"}
            </button>

            {productoReactivar && (
              <div className="producto-encontrado">

                {productoReactivar.imagen_url && (
                  <img
                    src={productoReactivar.imagen_url}
                    alt={productoReactivar.nombre}
                  />
                )}

                <h4>{productoReactivar.nombre}</h4>

                <p>
                  <strong>Descripción:</strong>{" "}
                  {productoReactivar.descripcion}
                </p>

                <p>
                  <strong>Precio:</strong>{" "}
                  {productoReactivar.precio} €
                </p>

                <p>
                  <strong>Color:</strong>{" "}
                  {productoReactivar.color}
                </p>

                <p>
                  <strong>Estado:</strong> Descatalogado
                </p>

                <p>
                  ¿Quieres volver a incorporar este producto al catálogo?
                </p>

                <div className="button-group">

                  <button
                    type="button"
                    className="secondary"
                    disabled={cargandoReactivar}
                    onClick={() => {
                      setProductoReactivar(null);
                      setSearchReactivar("");
                    }}
                  >
                    Cancelar
                  </button>

                  <button
                    type="button"
                    disabled={cargandoReactivar}
                    onClick={handleReactivarProducto}
                  >
                    {cargandoReactivar
                      ? "Reactivando..."
                      : "Volver a poner en catálogo"}
                  </button>

                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* ELIMINAR PRODUCTO DEFINITIVAMENTE */}
      {/* ========================= */}
      {showEliminarDefinitivo && (
        <div className="form-card eliminar-definitivo-card">

          <h3>Eliminar producto definitivamente</h3>

          <p className="aviso-eliminacion">
            Atención: esta operación no se puede deshacer.
            Se eliminarán el producto, sus tallas y sus líneas de detalle
            de los tickets y compras. Los tickets y las compras se conservarán.
          </p>

          <div className="formDireccion">

            <div className="input-group">
              <label>NOMBRE DEL PRODUCTO</label>

              <input
                type="text"
                placeholder="Introduce el nombre del producto"
                value={searchEliminarDefinitivo}
                onChange={(e) => {
                  setSearchEliminarDefinitivo(e.target.value);
                  setProductoEliminarDefinitivo(null);
                }}
              />
            </div>

            <button
              type="button"
              onClick={handleBuscarEliminarDefinitivo}
              disabled={cargandoEliminarDefinitivo}
            >
              {cargandoEliminarDefinitivo
                ? "Buscando..."
                : "Buscar producto"}
            </button>

            {productoEliminarDefinitivo && (
              <div className="producto-encontrado">

                {productoEliminarDefinitivo.imagen_url && (
                  <img
                    src={productoEliminarDefinitivo.imagen_url}
                    alt={productoEliminarDefinitivo.nombre}
                  />
                )}

                <h4>{productoEliminarDefinitivo.nombre}</h4>

                <p>
                  <strong>Descripción:</strong>{" "}
                  {productoEliminarDefinitivo.descripcion}
                </p>

                <p>
                  <strong>Precio:</strong>{" "}
                  {productoEliminarDefinitivo.precio} €
                </p>

                <p>
                  <strong>Color:</strong>{" "}
                  {productoEliminarDefinitivo.color}
                </p>

                <p>
                  <strong>Estado:</strong>{" "}
                  {productoEliminarDefinitivo.activo === false
                    ? "Descatalogado"
                    : "Activo"}
                </p>

                <div className="aviso-eliminacion">

                  <strong>¿Qué ocurrirá si continúas?</strong>

                  <ul>
                    <li>Se eliminará definitivamente el producto.</li>
                    <li>Se eliminarán sus tallas y el stock asociado.</li>
                    <li>Se eliminarán sus líneas de detalle de los tickets.</li>
                    <li>Las compras y los tickets seguirán existiendo.</li>
                    <li>Los totales históricos de las compras no se modificarán.</li>
                  </ul>

                </div>

                <div className="button-group">

                  <button
                    type="button"
                    className="secondary"
                    disabled={cargandoEliminarDefinitivo}
                    onClick={() => {
                      setProductoEliminarDefinitivo(null);
                      setSearchEliminarDefinitivo("");
                    }}
                  >
                    Cancelar
                  </button>

                  <button
                    type="button"
                    className="danger-button"
                    disabled={cargandoEliminarDefinitivo}
                    onClick={handleEliminarDefinitivo}
                  >
                    {cargandoEliminarDefinitivo
                      ? "Eliminando..."
                      : "Eliminar definitivamente"}
                  </button>

                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* CREAR PRODUCTO */}
      {/* ========================= */}
      {showProducto && (
        <div className="form-card">

          <h3>Crear nuevo producto</h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>NOMBRE</label>
              <input
                name="nombre"
                placeholder="Ej: Camiseta Oversize"
                onChange={handleProductoChange}
              />
            </div>

            <div className="input-group">
              <label>DESCRIPCIÓN</label>
              <input
                name="descripcion"
                placeholder="Descripción del producto"
                onChange={handleProductoChange}
              />
            </div>

            <div className="input-group">
              <label>PRECIO (€)</label>
              <input
                name="precio"
                type="number"
                step="0.01"
                placeholder="0.00"
                onChange={handleProductoChange}
              />
            </div>

            <div className="input-group">
              <label>COLOR</label>
              <input
                name="color"
                placeholder="Ej: Negro, Blanco, Rojo"
                onChange={handleProductoChange}
              />
            </div>

            <div className="input-group">
              <label>CATEGORÍA</label>

              <select
                name="categoriaId"
                onChange={handleProductoChange}
              >
                <option value="">Selecciona categoría</option>
                <option value="1">Hombre</option>
                <option value="2">Mujer</option>
              </select>
            </div>

            <div className="input-group">
              <label>IMAGEN</label>
              <input
                type="file"
                onChange={(e) => setImagenFile(e.target.files[0])}
              />
            </div>

            <button onClick={handleCrearProducto}>
              Crear producto
            </button>

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* BUSCAR USUARIO */}
      {/* ========================= */}
      {showBuscarUsuario && (
        <div className="form-card">

          <h3>
            {modoUsuario === "eliminar"
              ? "Eliminar usuario"
              : "Buscar usuario"}
          </h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>USERNAME</label>

              <input
                type="text"
                placeholder="Introduce el username"
                value={searchUsername}
                onChange={(e) => setSearchUsername(e.target.value)}
              />
            </div>

            <button onClick={handleBuscarUsuario}>
              {modoUsuario === "eliminar"
                ? "Eliminar usuario"
                : "Buscar usuario"}
            </button>

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* EDITAR USUARIO */}
      {/* ========================= */}
      {modoUsuario === "editar" && (
        <div className="form-card">

          <h3>Editar usuario</h3>

          <form onSubmit={handleSubmitUsuario} className="formDireccion">

            <div className="input-group">
              <label>NOMBRE</label>
              <input
                name="nombre"
                value={usuario.nombre}
                onChange={handleChange}
                placeholder="Nombre"
              />
            </div>

            <div className="input-group">
              <label>APELLIDO</label>
              <input
                name="apellido"
                value={usuario.apellido}
                onChange={handleChange}
                placeholder="Apellido"
              />
            </div>

            <div className="input-group">
              <label>EMAIL</label>
              <input
                name="email"
                value={usuario.email}
                onChange={handleChange}
                placeholder="Email"
              />
            </div>

            <div className="input-group">
              <label>USERNAME</label>
              <input
                name="username"
                value={usuario.username}
                onChange={handleChange}
                placeholder="Username"
              />
            </div>

            <div className="button-group">

              <button
                type="button"
                className="secondary"
                onClick={() => setModoUsuario(null)}
              >
                Cancelar
              </button>

              <button type="submit">
                Guardar cambios
              </button>

            </div>
          </form>
        </div>
      )}

      {/* ========================= */}
      {/* VER USUARIO */}
      {/* ========================= */}
      {modoUsuario === "ver" && (
        <div className="info-card">

          <h3>Información del usuario</h3>

          <p><strong>Nombre:</strong> {usuario.nombre}</p>
          <p><strong>Apellido:</strong> {usuario.apellido}</p>
          <p><strong>Email:</strong> {usuario.email}</p>
          <p><strong>Username:</strong> {usuario.username}</p>
          <p><strong>Rol:</strong> {usuario.roles}</p>

          <hr />

          {direccion ? (
            <>
              <p><strong>Dirección:</strong></p>
              <p>{direccion.calle}, {direccion.numero}</p>
              <p>{direccion.cp} - {direccion.municipio}</p>
              <p>{direccion.provincia}</p>
            </>
          ) : (
            <p>No tiene dirección registrada</p>
          )}

          <button
            className="secondary"
            onClick={() => setModoUsuario(null)}
            style={{ marginTop: "16px", width: "100%" }}
          >
            Cerrar
          </button>

        </div>
      )}

      {/* ========================= */}
      {/* BUSCAR PRODUCTO */}
      {/* ========================= */}
      {showBuscarProducto && (
        <div className="form-card">

          <h3>Buscar producto</h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>NOMBRE DEL PRODUCTO</label>

              <input
                type="text"
                placeholder="Ej: Camiseta, Pantalón..."
                value={searchProducto}
                onChange={(e) => setSearchProducto(e.target.value)}
              />
            </div>

            <button onClick={handleBuscarProducto}>
              Buscar producto
            </button>

            {productoEncontrado && !showModificarProducto && (
              <div className="producto-encontrado">

                <img
                  src={productoEncontrado.imagen_url}
                  alt=""
                />

                <p>
                  <strong>Nombre:</strong> {productoEncontrado.nombre}
                </p>

                <p>
                  <strong>Descripción:</strong> {productoEncontrado.descripcion}
                </p>

                <p>
                  <strong>Precio:</strong> {productoEncontrado.precio}€
                </p>

                <p>
                  <strong>Color:</strong> {productoEncontrado.color}
                </p>

              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* CONFIRMAR ELIMINACIÓN */}
      {/* ========================= */}
      {showConfirmarEliminar && (
        <div className="confirmacion-eliminacion">

          <h3>¿Estás seguro?</h3>

          <p>
            Vas a eliminar definitivamente el producto
            <strong> "{productoEliminarDefinitivo?.nombre}"</strong>.
          </p>

          <p>
            También se eliminarán sus tallas y sus líneas de detalle
            de las compras. Las compras y los tickets permanecerán registrados.
          </p>

          <p>Esta operación no se puede deshacer.</p>

          <div className="button-group">

            <button
              type="button"
              className="secondary"
              onClick={() => setShowConfirmarEliminar(false)}
              disabled={cargandoEliminarDefinitivo}
            >
              Cancelar
            </button>

            <button
              type="button"
              className="danger-button"
              onClick={handleEliminarDefinitivo}
              disabled={cargandoEliminarDefinitivo}
            >
              {cargandoEliminarDefinitivo
                ? "Eliminando..."
                : "Sí, eliminar"}
            </button>

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* MODIFICAR PRODUCTO */}
      {/* ========================= */}
      {showModificarProducto && productoEditando && (
        <div className="form-card">

          <h3>Modificar producto</h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>NOMBRE</label>

              <input
                value={productoEditando.nombre}
                onChange={(e) =>
                  setProductoEditando({
                    ...productoEditando,
                    nombre: e.target.value
                  })
                }
                placeholder="Nombre"
              />
            </div>

            <div className="input-group">
              <label>DESCRIPCIÓN</label>

              <input
                value={productoEditando.descripcion}
                onChange={(e) =>
                  setProductoEditando({
                    ...productoEditando,
                    descripcion: e.target.value
                  })
                }
                placeholder="Descripción"
              />
            </div>

            <div className="input-group">
              <label>PRECIO (€)</label>

              <input
                value={productoEditando.precio}
                onChange={(e) =>
                  setProductoEditando({
                    ...productoEditando,
                    precio: e.target.value
                  })
                }
                placeholder="Precio"
              />
            </div>

            <div className="input-group">
              <label>COLOR</label>

              <input
                value={productoEditando.color}
                onChange={(e) =>
                  setProductoEditando({
                    ...productoEditando,
                    color: e.target.value
                  })
                }
                placeholder="Color"
              />
            </div>

            <div className="input-group">
              <label>IMAGEN</label>

              <input
                type="file"
                onChange={(e) =>
                  setProductoEditando({
                    ...productoEditando,
                    nuevaImagen: e.target.files[0]
                  })
                }
              />
            </div>

            <div className="button-group">

              <button
                type="button"
                className="secondary"
                onClick={() => setShowModificarProducto(false)}
              >
                Cancelar
              </button>

              <button
                onClick={async () => {
                  const token = localStorage.getItem("token");
                  let imageUrl = productoEditando.imagen_url;

                  if (productoEditando.nuevaImagen) {
                    const formData = new FormData();
                    formData.append("file", productoEditando.nuevaImagen);

                    const resImg = await api.post(
                      "/files/upload",
                      formData,
                      {
                        headers: {
                          Authorization: `Bearer ${token}`,
                          "Content-Type": "multipart/form-data"
                        }
                      }
                    );

                    imageUrl = resImg.data;
                  }

                  await api.put(
                    `/productoUpdate/${productoEditando.id}`,
                    {
                      ...productoEditando,
                      imagen_url: imageUrl
                    },
                    {
                      headers: {
                        Authorization: `Bearer ${token}`
                      }
                    }
                  );

                  mostrarMensaje("Producto actualizado", "success");
                  setShowModificarProducto(false);
                  setProductoEditando(null);
                }}
              >
                Guardar cambios
              </button>

            </div>
          </div>
        </div>
      )}

      {/* ========================= */}
      {/* GESTIONAR STOCK */}
      {/* ========================= */}
      {showGestionStock && (
        <div className="form-card">

          <h3>Gestionar stock</h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>PRODUCTO</label>

              <input
                placeholder="Nombre del producto"
                value={searchStockProducto}
                onChange={(e) => setSearchStockProducto(e.target.value)}
              />
            </div>

            <button onClick={buscarProductoStock}>
              Buscar producto
            </button>

            {productoStock && (
              <div>

                <h4>{productoStock.nombre}</h4>

                {tallasStock.map((t) => (
                  <div key={t.id} className="stock-item">

                    <span>
                      <strong>{t.nombre}</strong>
                    </span>

                    <span>
                      Stock:{" "}
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={t.stock}
                        onChange={(e) => {
                          const valor = e.target.value;

                          setTallasStock((prev) =>
                            prev.map((talla) =>
                              talla.id === t.id
                                ? { ...talla, stock: valor }
                                : talla
                            )
                          );
                        }}
                        onBlur={(e) =>
                          establecerStock(t.id, e.target.value)
                        }
                        style={{ width: "65px" }}
                      />
                    </span>

                    <div className="stock-controls">
                      <button onClick={() => cambiarStock(t.id, 1)}>
                        +
                      </button>

                      <button onClick={() => cambiarStock(t.id, -1)}>
                        -
                      </button>
                    </div>

                  </div>
                ))}

              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================= */}
      {/* VER COMPRAS USUARIO */}
      {/* ========================= */}
      {showComprasUsuario && (
        <div className="form-card">

          <h3>Buscar compras de usuario</h3>

          <div className="formDireccion">

            <div className="input-group">
              <label>USERNAME</label>

              <input
                type="text"
                placeholder="Username del usuario"
                value={searchUsername}
                onChange={(e) => setSearchUsername(e.target.value)}
              />
            </div>

            <button
              onClick={buscarComprasUsuario}
              disabled={cargandoCompras}
            >
              {cargandoCompras ? "Buscando..." : "Buscar compras"}
            </button>

          </div>

          {!cargandoCompras && comprasUsuario.length > 0 && (
            <div className="compras-container">

              <h3>Compras del usuario: {searchUsername}</h3>

              {agruparComprasPorId(comprasUsuario).map((compra) => (
                <div key={compra.id} className="compra-card">

                  <div className="compra-header">

                    <p>
                      <strong>Pedido #:</strong> {compra.id}
                    </p>

                    <p>
                      <strong>Fecha:</strong>{" "}
                      {new Date(compra.fecha).toLocaleString()}
                    </p>

                    <p>
                      <strong>Estado:</strong>

                      <span className={
                        compra.estado === "PAGADO"
                          ? "estado-pagado"
                          : "estado-pendiente"
                      }>
                        {" "}{compra.estado}
                      </span>
                    </p>

                    <p>
                      <strong>Total del pedido:</strong>{" "}
                      ${compra.total?.toFixed(2) || compra.total} €
                    </p>

                  </div>

                  <h4>Detalles del pedido:</h4>

                  {compra.detalles.map((detalle, idx) => (
                    <div key={idx} className="producto-item">

                      <p>
                        <strong>Producto:</strong> {detalle.nombreProducto}
                      </p>

                      <p>
                        <strong>Talla:</strong> {detalle.talla}
                      </p>

                      <p>
                        <strong>Cantidad:</strong> {detalle.cantidad}
                      </p>

                      <p>
                        <strong>Precio unitario:</strong>{" "}
                        ${detalle.precioUnitario?.toFixed(2)} €
                      </p>

                      <p>
                        <strong>Subtotal:</strong>{" "}
                        ${(detalle.precioUnitario * detalle.cantidad).toFixed(2)} €
                      </p>

                    </div>
                  ))}

                  <hr />

                </div>
              ))}

              <div className="compras-resumen">
                <p>
                  <strong>Total gastado:</strong>{" "}
                  ${comprasUsuario.reduce(
                    (sum, d) => sum + (d.precioUnitario * d.cantidad),
                    0
                  ).toFixed(2)} €
                </p>
              </div>

            </div>
          )}

          {!cargandoCompras &&
            comprasUsuario.length === 0 &&
            searchUsername && (
              <p className="no-compras">
                No hay compras para el usuario "{searchUsername}"
              </p>
            )}

        </div>
      )}

            {/* ========================= */}
            {/* VER FAVORITOS ADMIN */}
            {/* ========================= */}
            {showFavoritos && (
              <div className="form-card favoritos-admin">

                <h3>Consultar favoritos de un usuario</h3>

                <div className="formDireccion">

                  <div className="input-group">

                    <label>USERNAME DEL USUARIO</label>

                    <input
                      type="text"
                      placeholder="Introduce el username"
                      value={searchUsernameFavoritos}
                      onChange={(e) => {
                        setSearchUsernameFavoritos(e.target.value);
                        setFavoritos([]);
                      }}
                    />

                  </div>

                  <button
                    type="button"
                    onClick={handleVerFavoritos}
                    disabled={cargandoFavoritos}
                  >
                    {cargandoFavoritos
                      ? "Buscando favoritos..."
                      : "Consultar favoritos"}
                  </button>

                </div>

                {cargandoFavoritos ? (

                  <p>Cargando favoritos...</p>

                ) : favoritos.length === 0 ? (

                  <p>
                    Introduce un username para consultar sus productos favoritos.
                  </p>

                ) : (

                  <div className="favoritos-grid">

                    {favoritos.map((favorito) => (
                      <button
                        type="button"
                        className="favorito-card"
                        key={favorito.productoId}
                        onClick={() => {
                          console.log(
                            "CLICK EN FAVORITO:",
                            favorito.productoId
                          );

                          navigate(`/producto/${favorito.productoId}`);
                        }}
                        style={{
                          display: "block",
                          width: "100%",
                          cursor: "pointer",
                          pointerEvents: "auto",
                          position: "relative",
                          zIndex: 1,
                          textAlign: "left",
                          border: "1px solid #e0e0e0",
                          font: "inherit",
                          color: "inherit"
                        }}
                      >

                        <img
                          src={favorito.imagenUrl}
                          alt={favorito.nombre}
                        />

                        <h4>{favorito.nombre}</h4>

                        <p>{favorito.descripcion}</p>

                        <p>
                          <strong>Precio:</strong> {favorito.precio} €
                        </p>

                        <p>
                          <strong>Color:</strong> {favorito.color}
                        </p>

                      </button>
                    ))}

                  </div>
                )}

              </div>
            )}

    </div>
  );
}

export default MenuDatosAdmin;
