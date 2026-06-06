package com.tienda.productos_backend.service;

import com.tienda.productos_backend.model.Producto;
import com.tienda.productos_backend.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductoService {

    @Autowired
    private ProductoRepository repo;

    public List<Producto> listar() {
        return repo.findAll();
    }

    public Optional<Producto> buscarPorId(Long id) {
        return repo.findById(id);
    }

    public Producto guardar(Producto p) {
        if (repo.existsByCodigo(p.getCodigo())) {
            throw new RuntimeException("El código ya existe");
        }
        return repo.save(p);
    }

    public Producto actualizar(Long id, Producto p) {
        p.setId(id);
        return repo.save(p);
    }

    public void eliminar(Long id) {
        repo.deleteById(id);
    }
}