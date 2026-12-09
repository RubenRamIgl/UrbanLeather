package backend.repository;

import backend.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductoRepository extends JpaRepository<Producto, Long> {

    List<Producto> findByActivoTrue();

    List<Producto> findByActivoTrueAndCategoriaId(Long categoriaId);

    List<Producto> findByActivoTrueAndNombreContainingIgnoreCase(String nombre);

    Optional<Producto> findByIdAndActivoTrue(Long id);

    List<Producto> findByActivoFalse();
}