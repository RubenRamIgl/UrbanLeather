
package backend.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "compras")
public class Compra {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @Column(nullable = false)
    private LocalDateTime fecha = LocalDateTime.now();

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EstadoCompra estado = EstadoCompra.PENDIENTE;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal total;

    // Importe acumulado de todas las devoluciones
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal totalDevuelto = BigDecimal.ZERO;

    @OneToMany(
            mappedBy = "compra",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<DetalleCompra> detalles;

    public enum EstadoCompra {
        PENDIENTE,
        PAGADO,
        ENVIADO,
        CANCELADO,
        DEVOLUCION_PARCIAL,
        DEVOLUCION_TOTAL
    }

    public Compra() {
    }

    public Compra(
            Usuario usuario,
            LocalDateTime fecha,
            EstadoCompra estado,
            BigDecimal total) {

        this.usuario = usuario;
        this.fecha = fecha;
        this.estado = estado;
        this.total = total;
        this.totalDevuelto = BigDecimal.ZERO;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }

    public LocalDateTime getFecha() {
        return fecha;
    }

    public void setFecha(LocalDateTime fecha) {
        this.fecha = fecha;
    }

    public EstadoCompra getEstado() {
        return estado;
    }

    public void setEstado(EstadoCompra estado) {
        this.estado = estado;
    }

    public BigDecimal getTotal() {
        return total;
    }

    public void setTotal(BigDecimal total) {
        this.total = total;
    }

    public BigDecimal getTotalDevuelto() {
        return totalDevuelto;
    }

    public void setTotalDevuelto(BigDecimal totalDevuelto) {
        this.totalDevuelto = totalDevuelto;
    }

    // Total original menos el importe devuelto
    public BigDecimal getTotalNeto() {
        if (total == null) {
            return BigDecimal.ZERO;
        }

        return total.subtract(
                totalDevuelto != null ? totalDevuelto : BigDecimal.ZERO
        );
    }

    public List<DetalleCompra> getDetalles() {
        return detalles;
    }

    public void setDetalles(List<DetalleCompra> detalles) {
        this.detalles = detalles;
    }
}
