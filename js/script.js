// Filtro dos produtos
const botoesFiltro = document.querySelectorAll(".filtro");
const produtos = document.querySelectorAll(".produto");

botoesFiltro.forEach(function(botao) {
  botao.addEventListener("click", function() {
    const categoriaEscolhida = botao.getAttribute("data-categoria");

    botoesFiltro.forEach(function(item) {
      item.classList.remove("ativo");
    });
    botao.classList.add("ativo");

    produtos.forEach(function(produto) {
      const categoriaProduto = produto.getAttribute("data-categoria");

      if (categoriaEscolhida === "todos" || categoriaEscolhida === categoriaProduto) {
        produto.style.display = "block";
      } else {
        produto.style.display = "none";
      }
    });
  });
});

// Adicionar produtos e calcular o total
const botoesAdicionar = document.querySelectorAll(".adicionar");
const listaPedido = document.getElementById("itensPedido");
const valorTotal = document.getElementById("valorTotal");
const limparPedido = document.getElementById("limparPedido");
let total = 0;
let quantidadeItens = 0;

function atualizarTotal() {
  valorTotal.textContent = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

botoesAdicionar.forEach(function(botao) {
  botao.addEventListener("click", function() {
    const nome = botao.getAttribute("data-nome");
    const preco = Number(botao.getAttribute("data-preco"));

    const avisoVazio = document.getElementById("pedidoVazio");
    if (avisoVazio) {
      avisoVazio.remove();
    }

    const item = document.createElement("li");
    item.className = "list-group-item d-flex justify-content-between";
    item.textContent = nome + " — " + preco.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
    listaPedido.appendChild(item);

    total += preco;
    quantidadeItens++;
    atualizarTotal();
  });
});

limparPedido.addEventListener("click", function() {
  listaPedido.innerHTML = '<li class="list-group-item text-muted" id="pedidoVazio">Seu pedido ainda está vazio.</li>';
  total = 0;
  quantidadeItens = 0;
  atualizarTotal();
});

// Validação simples do formulário
const formulario = document.getElementById("formPedido");
const mensagem = document.getElementById("mensagem");

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const nome = document.getElementById("nome").value.trim();

  if (quantidadeItens === 0) {
    mensagem.className = "mt-3 alert alert-warning";
    mensagem.textContent = "Adicione pelo menos um doce ao seu pedido antes de enviar.";
    return;
  }

  mensagem.className = "mt-3 alert alert-success";
  mensagem.textContent = "Obrigado, " + nome + "! Seu pedido foi simulado com sucesso. Total: " +
    valorTotal.textContent + ".";
  formulario.reset();
});
