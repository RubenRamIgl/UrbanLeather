
package backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "detalle_compra")
public class DetalleCompra {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "compra_id", nullable = false)
    @JsonIgnoreProperties({"detalles", "usuario"})
    private Compra compra;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "producto_id", nullable = false)
    private Producto producto;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "talla_id", nullable = false)
    private Talla talla;

    // Cantidad original comprada
    @Column(nullable = false)
    private int cantidad;

    // Cantidad que se ha devuelto
    @Column(nullable = false)
    private Integer cantidadDevuelta = 0;

    @Column(nullable = false)
    private BigDecimal precioUnitario;

    private String nombreProducto;

    public DetalleCompra() {}

    public DetalleCompra(
            Compra compra,
            Producto producto,
            Talla talla,
            int cantidad,
            BigDecimal precioUnitario,
            String nombreProducto) {

        this.compra = compra;
        this.producto = producto;
        this.talla = talla;
        this.cantidad = cantidad;
        this.cantidadDevuelta = 0;
        this.precioUnitario = precioUnitario;
        this.nombreProducto = nombreProducto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Compra getCompra() {
        return compra;
    }

    public void setCompra(Compra compra) {
        this.compra = compra;
    }

    public Producto getProducto() {
        return producto;
    }

    public void setProducto(Producto producto) {
        this.producto = producto;
    }

    public Talla getTalla() {
        return talla;
    }

    public void setTalla(Talla talla) {
        this.talla = talla;
    }

    public int getCantidad() {
        return cantidad;
    }

    public void setCantidad(int cantidad) {
        this.cantidad = cantidad;
    }

    public Integer getCantidadDevuelta() {
        return cantidadDevuelta == null ? 0 : cantidadDevuelta;
    }

    public void setCantidadDevuelta(Integer cantidadDevuelta) {
        this.cantidadDevuelta = cantidadDevuelta == null ? 0 : cantidadDevuelta;
    }

    // Unidades que todavía conserva el cliente
    public int getCantidadPendiente() {
        return cantidad - getCantidadDevuelta();
    }

    // Comprueba si se han devuelto todas las unidades
    public boolean isTotalmenteDevuelto() {
        return getCantidadPendiente() == 0;
    }

    // Importe correspondiente a las unidades devueltas
    public BigDecimal getImporteDevuelto() {
        return precioUnitario.multiply(
                BigDecimal.valueOf(getCantidadDevuelta())
        );
    }

    public BigDecimal getImportePendiente() {
        return precioUnitario.multiply(
                BigDecimal.valueOf(getCantidadPendiente())
        );
    }

    public BigDecimal getPrecioUnitario() {
        return precioUnitario;
    }

    public void setPrecioUnitario(BigDecimal precioUnitario) {
        this.precioUnitario = precioUnitario;
    }

    public String getNombreProducto() {
        return nombreProducto;
    }

    public void setNombreProducto(String nombreProducto) {
        this.nombreProducto = nombreProducto;
    }
}
