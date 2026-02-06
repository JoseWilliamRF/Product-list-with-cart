import { data } from './data.js';

import { renderProdutos, renderizarCarrinho } from './ui.js';

const productList = document.querySelector('#product_card_list');
const cartContainer = document.querySelector('#product_cart_list');

let cart = [];

renderProdutos(data, productList);

// FUNÇÃO DE CLIQUES DO BOTÃO

function inicializarEventos() {
  const lista = document.querySelectorAll('.btn-add-to-cart');
  lista.forEach(botaoIndividual => {
    botaoIndividual.addEventListener('click', () => {
      if (botaoIndividual.classList.contains('active')) return;
      const nome = botaoIndividual;
      adicionarAoCarrinho(nome);
    });
  });
}
inicializarEventos();

function adicionarAoCarrinho(botaoClicado) {
  const nomeDoProduto = botaoClicado.dataset.name;
  const borda = botaoClicado.parentElement.querySelector('.doce-img');
  const produtoOriginal = data.find(item => item.name === nomeDoProduto);
  const itemNoCarrinho = cart.find(item => item.name === nomeDoProduto);

  let qtdFinal = 0;
  let itemAtual = '';

  if (itemNoCarrinho) {
    itemNoCarrinho.quantity += 1;
    qtdFinal = itemNoCarrinho.quantity;
    itemAtual = itemNoCarrinho;
  } else {
    const novoObj = { ...produtoOriginal, quantity: 1 };
    itemAtual = novoObj;
    cart.push(novoObj);
    qtdFinal = 1;
  }
  botaoClicado.classList.add('active');
  borda.classList.add('img-selected');
  botaoClicado.innerHTML = `
  <div class = "btn-decrement">
  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" fill="none" viewBox="0 0 10 2"><path fill="currentColor" d="M0 .375h10v1.25H0V.375Z"/></svg>
  </div>
  <span class = "quantity-text">${qtdFinal} </span>
  <div class = "btn-increment"> 
  <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10"><path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>
  </div>`;

  const botaoMais = botaoClicado.querySelector('.btn-increment');
  const botaoMenos = botaoClicado.querySelector('.btn-decrement');
  const contadorTexto = botaoClicado.querySelector('.quantity-text');

  botaoMais.addEventListener('click', evento => {
    evento.stopPropagation();
    itemAtual.quantity++;
    renderizarCarrinho(cart, cartContainer);

    contadorTexto.innerText = itemAtual.quantity;
  });
  botaoMenos.addEventListener('click', evento => {
    evento.stopPropagation();
    if (itemAtual.quantity > 1) {
      itemAtual.quantity--;
      renderizarCarrinho(cart, cartContainer);
      contadorTexto.innerText = itemAtual.quantity;
    } else {
      const indexCart = cart.indexOf(itemAtual);
      if (indexCart > -1) {
        cart.splice(indexCart, 1);
        renderizarCarrinho(cart, cartContainer);
      }
      botaoClicado.classList.remove('active');
      borda.classList.remove('img-selected');

      botaoClicado.innerHTML = `<img src="./assets/images/icon-add-to-cart.svg" alt="Ícone" />
              Add to Cart`;
    }
  });

  renderizarCarrinho(cart, cartContainer);
}
renderizarCarrinho(cart, cartContainer);

cartContainer.addEventListener('click', evento => {
  const botaoRemover = evento.target.closest('.remove-item');

  if (botaoRemover) {
    const nome = botaoRemover.dataset.name;
    removerItemPeloX(nome);
  }
});
function removerItemPeloX(nome) {
  const index = cart.findIndex(item => item.name === nome);
  if (index !== -1) {
    cart.splice(index, 1);
    renderizarCarrinho(cart, cartContainer);

    const botaoNaGrade = document.querySelector(
      `.btn-add-to-cart[data-name="${nome}"]`,
    );
    if (botaoNaGrade) {
      botaoNaGrade.classList.remove('active');
      const bordaImagem = botaoNaGrade.parentElement.querySelector('.doce-img');
      if (bordaImagem) {
        bordaImagem.classList.remove('img-selected');
      }
      botaoNaGrade.innerHTML = `
        <img src="./assets/images/icon-add-to-cart.svg" alt="Ícone" />
        Add to Cart
      `;
    }
  }
}

cartContainer.addEventListener('click', evento => {
  const botaoConfirmar = evento.target.closest('.btn-confirm-order');
  if (botaoConfirmar) {
    const modal = document.querySelector('#modal-confirmacao');
    modal.classList.remove('hidden'); // Mostra a janelinha
  }
});
