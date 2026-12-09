
package backend.DTO;

import backend.model.Favorito;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class FavoritoDTO {

    private Long id;
    private Long productoId;
    private String nombre;
    private String descripcion;
    private BigDecimal precio;
    private String color;
    private String imagenUrl;
    private LocalDateTime fechaCreacion;

    public FavoritoDTO(Favorito favorito) {

        this.id = favorito.getId();

        this.productoId = favorito.getProducto().getId();
        this.nombre = favorito.getProducto().getNombre();
        this.descripcion = favorito.getProducto().getDescripcion();
        this.precio = favorito.getProducto().getPrecio();
        this.color = favorito.getProducto().getColor();
        this.imagenUrl = favorito.getProducto().getImagenUrl();

        this.fechaCreacion = favorito.getFechaCreacion();
    }

    public Long getId() {
        return id;
    }

    public Long getProductoId() {
        return productoId;
    }

    public String getNombre() {
        return nombre;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public BigDecimal getPrecio() {
        return precio;
    }

    public String getColor() {
        return color;
    }

    public String getImagenUrl() {
        return imagenUrl;
    }

    public LocalDateTime getFechaCreacion() {
        return fechaCreacion;
    }
}

