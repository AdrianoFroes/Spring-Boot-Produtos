package br.com.produtoapi.controller;

import br.com.produtoapi.entity.Produto;
import br.com.produtoapi.service.ProdutoService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/produtos")
public class ProdutoController {
	private final ProdutoService service;

	public ProdutoController(ProdutoService service) {
		this.service = service;
	}

	@PostMapping
	public Produto criar(@RequestBody Produto p) {
		return service.salvar(p);
	}

	@GetMapping
	public List<Produto> listar() {
		return service.listar();
	}

	@GetMapping("/{id}")
	public Produto buscar(@PathVariable Long id) {
		return service.buscar(id);
	}

	@PutMapping("/{id}")
	public Produto atualizar(@PathVariable Long id, @RequestBody Produto p) {
		return service.atualizar(id, p);
	}

	@DeleteMapping("/{id}")
	public void deletar(@PathVariable Long id) {
		service.deletar(id);
	}
}