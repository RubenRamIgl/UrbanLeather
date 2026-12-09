
package backend.repository;

import backend.model.Talla;
import backend.model.Talla.TallaNombre;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TallaRepository extends JpaRepository<Talla, Long> {

    List<Talla> findByProductoId(Long productoId);

    Optional<Talla> findByProductoIdAndNombre(Long productoId, TallaNombre nombre);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT t FROM Talla t WHERE t.id = :id")
    Optional<Talla> findByIdWithLock(@Param("id") Long id);
}
