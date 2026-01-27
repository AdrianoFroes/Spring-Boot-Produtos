const api = '/api/produtos';

const form = document.getElementById('form');
const idInput = document.getElementById('id');
const nomeInput = document.getElementById('nome');
const descricaoInput = document.getElementById('descricao');
const precoInput = document.getElementById('preco');
const lista = document.getElementById('lista');

form.addEventListener('submit', salvarProduto);

function salvarProduto(event) {
    event.preventDefault();

    const produto = {
        nome: nomeInput.value,
        descricao: descricaoInput.value,
        preco: parseFloat(precoInput.value)
    };

    const id = idInput.value;
    const metodo = id ? 'PUT' : 'POST';
    const url = id ? `${api}/${id}` : api;

    fetch(url, {
        method: metodo,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(produto)
    })
        .then(() => {
            form.reset();
            idInput.value = '';
            carregarProdutos();
        })
        .catch(err => alert('Erro ao salvar produto'));
}

function carregarProdutos() {
    fetch(api)
        .then(res => res.json())
        .then(produtos => {
            lista.innerHTML = '';
            produtos.forEach(p => {
                lista.innerHTML += `
                    <tr>
                        <td>${p.id}</td>
                        <td>${p.nome}</td>
                        <td>${p.descricao}</td>
                        <td>${p.preco.toFixed(2)}</td>
                        <td>
                            <button onclick="editar(${p.id})">Editar</button>
                            <button onclick="excluir(${p.id})">Excluir</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function editar(id) {
    fetch(`${api}/${id}`)
        .then(res => res.json())
        .then(p => {
            idInput.value = p.id;
            nomeInput.value = p.nome;
            descricaoInput.value = p.descricao;
            precoInput.value = p.preco;
        });
}

function excluir(id) {
    fetch(`${api}/${id}`, { method: 'DELETE' })
        .then(() => carregarProdutos());
}

carregarProdutos();
