
package backend.controller;

import backend.DTO.FavoritoDTO;
import backend.service.FavoritoService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/favoritos")
public class FavoritoController {

    private final FavoritoService favoritoService;

    public FavoritoController(FavoritoService favoritoService) {
        this.favoritoService = favoritoService;
    }

    // AÑADIR FAVORITO
    @PostMapping("/{productoId}")
    public ResponseEntity<FavoritoDTO> agregarFavorito(
            @PathVariable Long productoId,
            Authentication auth) {

        FavoritoDTO favorito = favoritoService.agregarFavorito(
                auth.getName(),
                productoId
        );

        return ResponseEntity.ok(favorito);
    }

    // OBTENER MIS FAVORITOS
    @GetMapping
    public ResponseEntity<List<FavoritoDTO>> obtenerFavoritos(
            Authentication auth) {

        return ResponseEntity.ok(
                favoritoService.obtenerFavoritos(auth.getName())
        );
    }

    // OBTENER FAVORITOS DE UN USUARIO (ADMIN)
    @GetMapping("/admin/{username}")
    public ResponseEntity<List<FavoritoDTO>> obtenerFavoritosAdmin(
            @PathVariable String username) {

        return ResponseEntity.ok(
                favoritoService.obtenerFavoritosAdmin(username)
        );
    }

    // ELIMINAR FAVORITO
    @DeleteMapping("/{productoId}")
    public ResponseEntity<String> eliminarFavorito(
            @PathVariable Long productoId,
            Authentication auth) {

        favoritoService.eliminarFavorito(
                auth.getName(),
                productoId
        );

        return ResponseEntity.ok(
                "Producto eliminado de favoritos"
        );
    }

    // COMPROBAR SI ES FAVORITO
    @GetMapping("/check/{productoId}")
    public ResponseEntity<Boolean> esFavorito(
            @PathVariable Long productoId,
            Authentication auth) {

        return ResponseEntity.ok(
                favoritoService.esFavorito(
                        auth.getName(),
                        productoId
                )
        );
    }
}
