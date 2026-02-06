export function renderProdutos(produtos, localDaGrade) {
  let htmlBuffer = '';
  produtos.forEach(produto => {
    const precoFormatado = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(produto.price);

    htmlBuffer += `<div class="product-card">
          <div class="product-img">
            <img
              class="doce-img"
              src="${produto.image.desktop}"
              alt="${produto.name}"
            />
            
            <button class="btn-img btn-add-to-cart" data-name ="${produto.name}">
              <img src="./assets/images/icon-add-to-cart.svg" alt="Ícone" />
              Add to Cart
            </button>
          </div>
          <div class="product-info">
            <p class="category">${produto.category}</p>
            <h3 class="name">${produto.name}</h3>
            <p class="price">${precoFormatado}</p>
          </div>
        </div>`;
  });
  localDaGrade.innerHTML = htmlBuffer;
}

export function renderizarCarrinho(carrinho, localDoCarrinho) {
  localDoCarrinho.innerHTML = '';

  if (carrinho.length === 0) {
    localDoCarrinho.innerHTML = ` <h2 class="cart-title">Your Cart (0)</h2>  <div class="empty-cart-message">
          <img src="./assets/images/illustration-empty-cart.svg" alt="Bolo triste" />
          <p>Your added items will appear here</p>
        </div>`;
    return;
  }
  let htmlItens = '';
  let totalPreco = 0;
  let totalQtd = 0;

  carrinho.forEach(item => {
    totalQtd += item.quantity;
    totalPreco += item.price * item.quantity;

    htmlItens += ` <div class="cart-item">
          <p class="item-name">${item.name}</p>
          <div class="item-info">
            <div class="cart-info">
              <span class="item-qtd">${item.quantity}x</span>
              <span class="item-price">@$ ${item.price.toFixed(2)}</span>
              <span class="item-total">$ ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <button class="remove-item" data-name="${item.name}">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="10"
                height="10"
                fill="none"
                viewBox="0 0 10 10"
              >
                <path
                  fill="#CAAFA7"
                  d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
                />
              </svg>
            </button>
          </div>
        </div> `;
  });
  localDoCarrinho.innerHTML = `<h2 class ="cart-title">Your Cart (${totalQtd})</h2>
                       ${htmlItens}
                    <div class="cart-footer">
                    <div class="order-total">
                      <span class="text-total">Order Total</span>
                      <span class="price-total">$${totalPreco.toFixed(2)}</span>
                    </div>

                    <div class="carbon-neutral">
                      <img src="./assets/images/icon-carbon-neutral.svg" alt="tree" />
                      <p>This is a <strong>carbon-neutral</strong> delivery</p>
                    </div>

                    <button class="btn-confirm-order">Confirm Order</button>
                  </div>`;
}
