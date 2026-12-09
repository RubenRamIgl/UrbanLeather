
package backend.service;

import backend.DTO.FavoritoDTO;
import backend.model.Favorito;
import backend.model.Producto;
import backend.model.Usuario;
import backend.repository.FavoritoRepository;
import backend.repository.ProductoRepository;
import backend.repository.UsuarioRepository;
import backend.error.excepciones.NoEncontradoException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FavoritoService {

    private final FavoritoRepository favoritoRepository;
    private final UsuarioRepository usuarioRepository;
    private final ProductoRepository productoRepository;

    public FavoritoService(
            FavoritoRepository favoritoRepository,
            UsuarioRepository usuarioRepository,
            ProductoRepository productoRepository) {

        this.favoritoRepository = favoritoRepository;
        this.usuarioRepository = usuarioRepository;
        this.productoRepository = productoRepository;
    }

    // AÑADIR FAVORITO
    @Transactional
    public FavoritoDTO agregarFavorito(
            String username,
            Long productoId) {

        Usuario usuario = usuarioRepository
                .findByUsername(username)
                .orElseThrow(() ->
                        new NoEncontradoException("Usuario no encontrado"));

        Producto producto = productoRepository
                .findByIdAndActivoTrue(productoId)
                .orElseThrow(() ->
                        new NoEncontradoException("Producto no encontrado"));

        // Evitar favoritos duplicados
        Favorito favoritoExistente = favoritoRepository
                .findByUsuarioUsernameAndProductoId(
                        username, productoId)
                .orElse(null);

        if (favoritoExistente != null) {
            return new FavoritoDTO(favoritoExistente);
        }

        Favorito favorito = new Favorito(usuario, producto);

        Favorito guardado = favoritoRepository.save(favorito);

        return new FavoritoDTO(guardado);
    }

    // OBTENER TODOS LOS FAVORITOS DEL USUARIO
    @Transactional(readOnly = true)
    public List<FavoritoDTO> obtenerFavoritos(String username) {

        return favoritoRepository
                .findByUsuarioUsernameOrderByFechaCreacionDesc(username)
                .stream()
                .filter(favorito -> favorito.getProducto().isActivo())
                .map(FavoritoDTO::new)
                .toList();
    }

    // OBTENER FAVORITOS DE UN USUARIO (ADMIN)
    @Transactional(readOnly = true)
    public List<FavoritoDTO> obtenerFavoritosAdmin(String username) {

        // Comprobar que el usuario existe
        usuarioRepository.findByUsername(username)
                .orElseThrow(() ->
                        new NoEncontradoException("Usuario no encontrado"));

        // Obtener sus favoritos
        return favoritoRepository
                .findByUsuarioUsernameOrderByFechaCreacionDesc(username)
                .stream()
                .filter(favorito -> favorito.getProducto().isActivo())
                .map(FavoritoDTO::new)
                .toList();
    }

    // ELIMINAR FAVORITO
    @Transactional
    public void eliminarFavorito(
            String username,
            Long productoId) {

        Favorito favorito = favoritoRepository
                .findByUsuarioUsernameAndProductoId(
                        username, productoId)
                .orElseThrow(() ->
                        new NoEncontradoException(
                                "Este producto no está en tus favoritos"));

        favoritoRepository.delete(favorito);
    }

    // COMPROBAR SI UN PRODUCTO ESTÁ EN FAVORITOS
    @Transactional(readOnly = true)
    public boolean esFavorito(String username, Long productoId) {

        return favoritoRepository
                .findByUsuarioUsernameAndProductoId(username, productoId)
                .map(favorito -> favorito.getProducto().isActivo())
                .orElse(false);
    }


}

