import { cartFunction } from './cart.js';

const API_URL = 'http://localhost:3001/api/products';

const loadProducts = async () => {
  const $container = document.getElementById('product-container');

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      $container.innerHTML = `<p>Error al cargar productos</p>`;
      return;
    }

    const products = await response.json();

    $container.innerHTML = '';

    products.forEach((product) => {
      const productHTML = `
        <div class="product-card">
          <img src="./img/products/${product.image || 'zapatitos2.png'}" alt="${product.name}" width="150px">
          <h2 class="product-name">${product.name}</h2>
          <p class="product-price">$${product.price}</p>
          <p class="product-description">${product.description || ''}</p>
          <div class="container-cart">
            <button
              class="add-to-cart"
              data-id="${product._id}"
              data-name="${product.name}"
              data-price="${product.price}">
              Agregar al Carrito
            </button>
          </div>
        </div>
      `;

      $container.insertAdjacentHTML('beforeend', productHTML);
    });

  } catch (error) {
    console.error('Error al obtener los productos', error);
    $container.innerHTML = `<p>Error al conectar con el servidor.</p>`;
  }
};

document.addEventListener('DOMContentLoaded', async () => {
  await loadProducts();  // primero pinto las tarjetas
  cartFunction();        // luego activo la lógica del carrito sobre esos botones
});


