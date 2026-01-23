package br.com.produtoapi.service;

import br.com.produtoapi.entity.Produto;
import br.com.produtoapi.repository.ProdutoRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProdutoService {
	private final ProdutoRepository repo;

	public ProdutoService(ProdutoRepository repo) {
		this.repo = repo;
	}

	public Produto salvar(Produto p) {
		return repo.save(p);
	}

	public List<Produto> listar() {
		return repo.findAll();
	}

	public Produto buscar(Long id) {
		return repo.findById(id).orElseThrow();
	}

	public Produto atualizar(Long id, Produto p) {
		Produto e = buscar(id);
		e.setNome(p.getNome());
		e.setDescricao(p.getDescricao());
		e.setPreco(p.getPreco());
		return repo.save(e);
	}

	public void deletar(Long id) {
		repo.deleteById(id);
	}
}