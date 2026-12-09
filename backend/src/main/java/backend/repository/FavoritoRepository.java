
package backend.repository;

import backend.model.Favorito;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FavoritoRepository
        extends JpaRepository<Favorito, Long> {

    List<Favorito> findByUsuarioUsernameOrderByFechaCreacionDesc(
            String username
    );

    Optional<Favorito> findByUsuarioUsernameAndProductoId(
            String username,
            Long productoId
    );

    boolean existsByUsuarioUsernameAndProductoId(
            String username,
            Long productoId
    );

    void deleteByUsuarioUsernameAndProductoId(
            String username,
            Long productoId
    );

    void deleteByProductoId(Long productoId);

    void deleteByUsuarioId(Long usuarioId);
}

